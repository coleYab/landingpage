import { NextResponse } from "next/server";
import { getSiteUrl, getStripeClient, isStripeConfigured } from "@/lib/stripe";
import { fulfillShopCheckoutSession } from "@/lib/shop-fulfillment";
import { updateBookingByStripeSession } from "@/lib/persistence";
import { sendBookingConfirmationEmail } from "@/lib/email";

export async function POST(request) {
  if (!isStripeConfigured() || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "Stripe webhook secrets are not configured" },
      { status: 503 }
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  const rawBody = await request.text();
  const stripe = getStripeClient();

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Stripe webhook signature verification failed:", err.message);
    return NextResponse.json(
      { error: `Webhook signature verification failed: ${err.message}` },
      { status: 400 }
    );
  }

  const siteUrl = getSiteUrl(request);

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      if (session.metadata?.kind === "booking") {
        const updatedBooking = await updateBookingByStripeSession(session.id, {
          status: "confirmed",
          paymentStatus: "paid",
          confirmationEmailSentAt: new Date(),
        });
        if (updatedBooking) {
          try {
            await sendBookingConfirmationEmail({ booking: updatedBooking, siteUrl });
          } catch (emailErr) {
            console.error("Booking confirmation email failed:", emailErr);
          }
        }
      } else {
        await fulfillShopCheckoutSession(session, siteUrl);
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Stripe webhook processing error:", err);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
