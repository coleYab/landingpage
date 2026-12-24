import crypto from "crypto";
import { NextResponse } from "next/server";
import { upsertPendingSubscriber } from "@/lib/persistence";
import { sendNewsletterDoubleOptInEmail } from "@/lib/email";
import { getSiteUrl } from "@/lib/stripe";

const CONSENT_TEXT =
  "I agree to receive email updates and the free prompt pack from Axonova Consulting (UK GDPR & PECR double opt-in).";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = (body?.email || "").trim().toLowerCase();
    const name = (body?.name || "").trim();
    const source = (body?.source || "website").trim();
    const consent = Boolean(body?.consent);

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        {
          success: false,
          error: "Explicit consent checkbox must be ticked before subscribing (UK GDPR / PECR).",
        },
        { status: 400 }
      );
    }

    const rawToken = crypto.randomBytes(24).toString("hex");
    const confirmTokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const confirmTokenExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const unsubscribeToken = crypto.randomBytes(20).toString("hex");

    const { alreadyConfirmed } = await upsertPendingSubscriber({
      email,
      name,
      source,
      leadMagnet: "hr-starter-prompt-pack",
      consentText: CONSENT_TEXT,
      confirmTokenHash,
      confirmTokenExpiresAt,
      unsubscribeToken,
    });

    if (alreadyConfirmed) {
      return NextResponse.json({
        success: true,
        alreadyConfirmed: true,
        message: "You are already subscribed! Check your inbox or download your Starter Prompt Pack from /resources.",
      });
    }

    const siteUrl = getSiteUrl(request);
    const confirmUrl = `${siteUrl}/newsletter/confirm?token=${rawToken}`;

    const emailResult = await sendNewsletterDoubleOptInEmail({
      email,
      name,
      confirmUrl,
    });

    return NextResponse.json({
      success: true,
      message:
        "Almost done! Check your inbox and click the confirmation button to unlock your Free Starter HR Prompt Pack.",
      // Provide local preview link ONLY when Resend isn't configured in non-prod dev/testing
      ...(emailResult?.skipped && process.env.NODE_ENV !== "production"
        ? { confirmPreviewUrl: `/newsletter/confirm?token=${rawToken}` }
        : {}),
    });
  } catch (err) {
    console.error("Newsletter subscribe error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to process subscription right now." },
      { status: 500 }
    );
  }
}
