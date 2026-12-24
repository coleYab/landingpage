import crypto from "crypto";
import { NextResponse } from "next/server";
import {
  confirmSubscriberAtomically,
  updateSubscriberProviders,
} from "@/lib/persistence";
import { syncConfirmedSubscriberToEsps } from "@/lib/esp";
import { sendLeadMagnetWelcomeEmail } from "@/lib/email";
import { getSiteUrl } from "@/lib/stripe";

/**
 * Confirmation uses POST (triggered by explicit user click on /newsletter/confirm)
 * so email security link scanners prefetched via GET cannot consume single-use tokens.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const token = (body?.token || "").trim();
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Confirmation token is missing." },
        { status: 400 }
      );
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const subscriber = await confirmSubscriberAtomically(tokenHash);

    if (!subscriber) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This confirmation link is invalid, expired, or has already been used.",
        },
        { status: 410 }
      );
    }

    const syncedProviders = await syncConfirmedSubscriberToEsps({
      email: subscriber.email,
      name: subscriber.name,
      source: subscriber.source,
    });
    await updateSubscriberProviders(subscriber.email, syncedProviders);

    const siteUrl = getSiteUrl(request);
    const leadMagnetDownloadUrl = `${siteUrl}/api/newsletter/lead-magnet`;
    const unsubscribeUrl = `${siteUrl}/newsletter/unsubscribe?token=${subscriber.unsubscribeToken}`;

    try {
      await sendLeadMagnetWelcomeEmail({
        email: subscriber.email,
        name: subscriber.name,
        leadMagnetDownloadUrl,
        unsubscribeUrl,
      });
    } catch (emailErr) {
      console.error("Welcome lead magnet email failed:", emailErr);
    }

    return NextResponse.json({
      success: true,
      email: subscriber.email,
      leadMagnetUrl: "/api/newsletter/lead-magnet",
      unsubscribeUrl: `/newsletter/unsubscribe?token=${subscriber.unsubscribeToken}`,
      syncedProviders,
    });
  } catch (err) {
    console.error("Newsletter confirm error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to confirm subscription." },
      { status: 500 }
    );
  }
}
