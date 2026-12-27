import { NextResponse } from "next/server";
import {
  findBookingByRefOrSession,
  updateBookingByStripeSession,
} from "@/lib/persistence";
import { getSiteUrl, getStripeClient, isStripeConfigured } from "@/lib/stripe";
import { sendBookingConfirmationEmail } from "@/lib/email";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("session_id");
    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: "session_id is required" },
        { status: 400 }
      );
    }

    let booking = await findBookingByRefOrSession({ stripeSessionId: sessionId });
    if (!booking) {
      return NextResponse.json(
        { success: false, error: "Booking not found" },
        { status: 404 }
      );
    }

    if (booking.status !== "confirmed" && isStripeConfigured()) {
      const stripe = getStripeClient();
      const stripeSession = await stripe.checkout.sessions.retrieve(sessionId);
      if (stripeSession.payment_status === "paid") {
        booking = await updateBookingByStripeSession(sessionId, {
          status: "confirmed",
          paymentStatus: "paid",
          confirmationEmailSentAt: new Date(),
        });
        try {
          await sendBookingConfirmationEmail({
            booking,
            siteUrl: getSiteUrl(request),
          });
        } catch (emailErr) {
          console.error("Booking email fallback failed:", emailErr);
        }
      }
    }

    return NextResponse.json({ success: true, booking });
  } catch (err) {
    console.error("Booking session check error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to verify booking payment" },
      { status: 500 }
    );
  }
}
