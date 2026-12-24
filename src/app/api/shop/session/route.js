import { NextResponse } from "next/server";
import { findOrderBySessionId } from "@/lib/persistence";
import { getSiteUrl, getStripeClient, isStripeConfigured } from "@/lib/stripe";
import { fulfillShopCheckoutSession } from "@/lib/shop-fulfillment";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("session_id");

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: "session_id query parameter is required" },
        { status: 400 }
      );
    }

    let order = await findOrderBySessionId(sessionId);

    if (!order && isStripeConfigured()) {
      const stripe = getStripeClient();
      const session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ["payment_intent"],
      });

      if (session.payment_status !== "paid") {
        return NextResponse.json(
          {
            success: false,
            error: "Payment has not completed yet.",
          },
          { status: 402 }
        );
      }

      order = await fulfillShopCheckoutSession(session, getSiteUrl(request));
    }

    if (!order) {
      return NextResponse.json(
        { success: false, error: "Order not found for this checkout session." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      order: {
        orderNumber: order.orderNumber,
        invoiceNumber: order.invoiceNumber,
        customerEmail: order.customerEmail,
        totalPence: order.totalPence,
        currency: order.currency,
        paymentMethodLabel: order.paymentMethodLabel,
        downloadToken: order.downloadToken,
        tokenExpiresAt: order.tokenExpiresAt,
        maxDownloads: order.maxDownloads,
        downloadCount: order.downloadCount,
        items: (order.items || []).map((i) => ({
          slug: i.slug,
          title: i.title,
          license: i.license,
          quantity: i.quantity,
          unitPricePence: i.unitPricePence,
          fileFormats: i.fileFormats,
        })),
      },
    });
  } catch (err) {
    console.error("Shop session lookup error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to verify order session." },
      { status: 500 }
    );
  }
}
