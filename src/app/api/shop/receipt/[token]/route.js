import { NextResponse } from "next/server";
import { findOrderByDownloadToken } from "@/lib/persistence";
import { generateVatReceiptPdf } from "@/lib/pdf";

export async function GET(_request, { params }) {
  try {
    const { token } = await params;
    if (!token) {
      return NextResponse.json({ error: "Missing token" }, { status: 400 });
    }

    const order = await findOrderByDownloadToken(token);
    if (!order) {
      return NextResponse.json({ error: "Receipt not found" }, { status: 404 });
    }

    const pdfBuffer = await generateVatReceiptPdf(order);
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${order.invoiceNumber}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Receipt generation error:", err);
    return NextResponse.json(
      { error: "Unable to generate VAT receipt." },
      { status: 500 }
    );
  }
}
