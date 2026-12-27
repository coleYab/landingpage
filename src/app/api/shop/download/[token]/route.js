import { NextResponse } from "next/server";
import {
  findOrderByDownloadToken,
  incrementOrderDownloadCount,
} from "@/lib/persistence";
import {
  createSignedProductUrl,
  isObjectStorageConfigured,
  readLocalPrivateProduct,
} from "@/lib/storage";

export async function GET(request, { params }) {
  try {
    const { token } = await params;
    const { searchParams } = new URL(request.url);
    const itemIndex = Math.max(0, parseInt(searchParams.get("item") || "0", 10) || 0);

    if (!token) {
      return NextResponse.json({ error: "Missing download token" }, { status: 400 });
    }

    const order = await findOrderByDownloadToken(token);
    if (!order) {
      return NextResponse.json({ error: "Download link not found" }, { status: 404 });
    }

    if (new Date(order.tokenExpiresAt) <= new Date()) {
      return NextResponse.json(
        { error: "This download link has expired (72-hour window elapsed)." },
        { status: 410 }
      );
    }

    if ((order.downloadCount || 0) >= (order.maxDownloads || 5)) {
      return NextResponse.json(
        { error: "Maximum download limit reached for this order." },
        { status: 429 }
      );
    }

    const targetItem = order.items?.[itemIndex];
    if (!targetItem) {
      return NextResponse.json({ error: "Requested item not found in order" }, { status: 404 });
    }

    const updated = await incrementOrderDownloadCount(token);
    if (!updated) {
      return NextResponse.json(
        { error: "Download link expired or download quota reached." },
        { status: 410 }
      );
    }

    const storageTarget = String(targetItem.storageKey || "").trim();

    if (/^https?:\/\//i.test(storageTarget)) {
      let parsedUrl;
      try {
        parsedUrl = new URL(storageTarget);
      } catch {
        return NextResponse.json(
          { error: "Invalid external delivery link configured for this product." },
          { status: 500 }
        );
      }
      if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {
        return NextResponse.redirect(parsedUrl.toString(), 302);
      }
    }

    const safeFilename = `${targetItem.slug}-${targetItem.license}.pdf`;

    if (isObjectStorageConfigured()) {
      const signedUrl = await createSignedProductUrl(
        storageTarget,
        safeFilename,
        120
      );
      if (signedUrl) {
        return NextResponse.redirect(signedUrl, 302);
      }
    }

    const { buffer } = await readLocalPrivateProduct(storageTarget);

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${safeFilename}"`,
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (err) {
    console.error("Shop download error:", err);
    return NextResponse.json(
      { error: "Unable to deliver digital resource." },
      { status: 500 }
    );
  }
}
