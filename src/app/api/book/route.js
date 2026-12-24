import crypto from "crypto";
import { NextResponse } from "next/server";
import { getBookingSessionById } from "@/data/booking-data";
import { saveBookingRecord } from "@/lib/persistence";
import { sendBookingConfirmationEmail } from "@/lib/email";
import { getSiteUrl, getStripeClient, isStripeConfigured } from "@/lib/stripe";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      sessionType,
      scheduledDate,
      scheduledTimeLondon,
      name,
      email,
      focusTopic,
      assessmentScore,
    } = body || {};

    if (!name || !email || !scheduledDate || !scheduledTimeLondon) {
      return NextResponse.json(
        {
          success: false,
          error: "Name, email, date, and London time slot are required.",
        },
        { status: 400 }
      );
    }

    const session = getBookingSessionById(sessionType);
    const bookingRef = `BK-${new Date().getFullYear()}-${crypto.randomInt(
      100000,
      999999
    )}`;
    const siteUrl = getSiteUrl(request);

    // Free Discovery Call -> confirm immediately & send email
    if (session.pricePence === 0) {
      const booking = await saveBookingRecord({
        bookingRef,
        sessionType: session.id,
        sessionTitle: session.title,
        durationMinutes: session.durationMinutes,
        pricePence: 0,
        currency: "gbp",
        scheduledDate,
        scheduledTimeLondon,
        timezone: "Europe/London",
        name: name.trim(),
        email: email.trim().toLowerCase(),
        focusTopic: (focusTopic || "").trim(),
        assessmentScore:
          typeof assessmentScore === "number" ? assessmentScore : null,
        status: "confirmed",
        confirmationEmailSentAt: new Date(),
      });

      try {
        await sendBookingConfirmationEmail({ booking, siteUrl });
      } catch (emailErr) {
        console.error("Free booking email failed:", emailErr);
      }

      return NextResponse.json({
        success: true,
        booking,
      });
    }

    // Paid Consultation or 1:1 Coaching -> Stripe Checkout in GBP
    if (!isStripeConfigured()) {
      if (
        process.env.NODE_ENV !== "production" &&
        process.env.ALLOW_TEST_CHECKOUT === "true"
      ) {
        const testSessionId = `cs_book_sim_${Date.now()}`;
        const booking = await saveBookingRecord({
          bookingRef,
          sessionType: session.id,
          sessionTitle: session.title,
          durationMinutes: session.durationMinutes,
          pricePence: session.pricePence,
          currency: "gbp",
          scheduledDate,
          scheduledTimeLondon,
          timezone: "Europe/London",
          name: name.trim(),
          email: email.trim().toLowerCase(),
          focusTopic: (focusTopic || "").trim(),
          assessmentScore:
            typeof assessmentScore === "number" ? assessmentScore : null,
          status: "confirmed",
          stripeSessionId: testSessionId,
          confirmationEmailSentAt: new Date(),
        });
        return NextResponse.json({
          success: true,
          checkoutUrl: `${siteUrl}/book/success?session_id=${testSessionId}`,
          booking,
          simulated: true,
        });
      }

      return NextResponse.json(
        {
          success: false,
          error:
            "Stripe payments are not configured yet. Set STRIPE_SECRET_KEY in .env.local or book a Free Discovery Call.",
        },
        { status: 503 }
      );
    }

    const stripe = getStripeClient();
    const stripeSession = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: email.trim().toLowerCase(),
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "gbp",
            unit_amount: session.pricePence,
            product_data: {
              name: `${session.title} (${session.durationMinutes} mins)`,
              description: `${scheduledDate} at ${scheduledTimeLondon} (Europe/London) • Zoom Session`,
            },
          },
        },
      ],
      tax_id_collection: { enabled: true },
      allow_promotion_codes: true,
      success_url: `${siteUrl}/book/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/book?session=${session.id}`,
      metadata: {
        kind: "booking",
        bookingRef,
        sessionType: session.id,
      },
    });

    await saveBookingRecord({
      bookingRef,
      sessionType: session.id,
      sessionTitle: session.title,
      durationMinutes: session.durationMinutes,
      pricePence: session.pricePence,
      currency: "gbp",
      scheduledDate,
      scheduledTimeLondon,
      timezone: "Europe/London",
      name: name.trim(),
      email: email.trim().toLowerCase(),
      focusTopic: (focusTopic || "").trim(),
      assessmentScore:
        typeof assessmentScore === "number" ? assessmentScore : null,
      status: "pending_payment",
      stripeSessionId: stripeSession.id,
    });

    return NextResponse.json({
      success: true,
      checkoutUrl: stripeSession.url,
    });
  } catch (err) {
    console.error("Booking API error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Booking failed." },
      { status: 500 }
    );
  }
}
