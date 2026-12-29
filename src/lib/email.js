import { Resend } from "resend";

const PRIMARY = "#0b3937";
const ACCENT = "#a9fa60";

function getResendClient() {
  if (!process.env.RESEND_API_KEY) return null;
  return new Resend(process.env.RESEND_API_KEY.trim());
}

/** Sends a payload through Resend and throws if the SDK returns an API error object. */
export async function sendViaResend(resend, payload) {
  const result = await resend.emails.send(payload);
  if (result?.error) {
    throw new Error(
      `Resend API error (${result.error.statusCode || result.error.name || "error"}): ${
        result.error.message || "Email delivery failed"
      }`
    );
  }
  return result?.data || result;
}

function getFromEmail() {
  return (
    process.env.FROM_EMAIL ||
    "Axonova Consulting <info@axonovaconsulting.co.uk>"
  );
}

function getTeamEmail() {
  return process.env.TEAM_EMAIL || "info@axonovaconsulting.co.uk";
}

function wrapEmailLayout({ title, subtitle, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="font-family: Arial, Helvetica, sans-serif; background-color: #f4f7f6; margin: 0; padding: 24px; color: #1d2b2a;">
  <div style="max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #dce5e2; box-shadow: 0 8px 24px rgba(11,57,55,0.08);">
    <div style="background-color: ${PRIMARY}; padding: 32px 28px; text-align: center;">
      <div style="color: ${ACCENT}; font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px;">AXONOVA CONSULTING</div>
      <h1 style="margin: 0; color: #ffffff; font-size: 24px; line-height: 1.3;">${title}</h1>
      ${subtitle ? `<p style="margin: 8px 0 0; color: #cfe2dd; font-size: 14px;">${subtitle}</p>` : ""}
    </div>
    <div style="padding: 30px 28px;">
      ${bodyHtml}
      <p style="margin: 28px 0 4px; font-size: 15px;">Best regards,</p>
      <p style="margin: 0; font-size: 15px; font-weight: 700; color: ${PRIMARY};">The Axonova Consulting Team</p>
    </div>
    <div style="background-color: #f1f5f4; padding: 16px 24px; text-align: center; font-size: 12px; color: #5f7470; border-top: 1px solid #e1e9e7;">
      &copy; ${new Date().getFullYear()} Axonova Consulting &bull; London, UK &bull; <a href="https://axonovaconsulting.co.uk" style="color: ${PRIMARY}; text-decoration: none;">axonovaconsulting.co.uk</a>
    </div>
  </div>
</body>
</html>`;
}

export async function sendAssessmentResultsEmail({
  name,
  email,
  company,
  totalScore,
  readinessLevel,
  ratingTitle,
  insight,
  actionSteps = [],
  pillarScores = [],
  siteUrl = "https://axonovaconsulting.co.uk",
}) {
  const resend = getResendClient();
  if (!resend) return { skipped: true, reason: "RESEND_API_KEY not configured" };

  const bookUrl = `${siteUrl}/book?session=discovery&name=${encodeURIComponent(
    name || ""
  )}&email=${encodeURIComponent(email || "")}&score=${totalScore}`;

  const pillarRows = pillarScores
    .map(
      (p) => `
      <tr>
        <td style="padding: 8px 10px; border-bottom: 1px solid #edf2f0; font-size: 14px; color: #1d2b2a;">${p.name}</td>
        <td style="padding: 8px 10px; border-bottom: 1px solid #edf2f0; font-size: 14px; font-weight: 700; color: ${PRIMARY}; text-align: right;">${p.percentage}%</td>
      </tr>`
    )
    .join("");

  const stepsHtml = actionSteps
    .map(
      (step) =>
        `<li style="margin-bottom: 10px; line-height: 1.5; font-size: 14px; color: #2b3c3a;">${step}</li>`
    )
    .join("");

  const html = wrapEmailLayout({
    title: "Your AI Readiness Assessment Results",
    subtitle: "AI Transformation, Done Right.",
    bodyHtml: `
      <p style="font-size: 15px; margin-top: 0;">Hello <strong>${name}</strong>${company ? ` (${company})` : ""},</p>
      <p style="font-size: 15px; line-height: 1.6;">Thank you for completing the Axonova AI Readiness Assessment. Below is your organisation's 5-pillar score summary and tailored next steps.</p>

      <div style="background: #f4f8f6; border: 2px solid ${PRIMARY}; border-radius: 10px; padding: 22px; text-align: center; margin: 22px 0;">
        <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #526c67;">Overall Readiness Score</div>
        <div style="font-size: 46px; font-weight: 800; color: ${PRIMARY}; line-height: 1.1; margin: 6px 0;">${totalScore}<span style="font-size: 20px; font-weight: 400; color: #5f7470;">/100</span></div>
        <div style="font-size: 18px; font-weight: 700; color: ${PRIMARY};">${readinessLevel}</div>
        <span style="display: inline-block; margin-top: 10px; padding: 5px 14px; border-radius: 999px; background: ${ACCENT}; color: ${PRIMARY}; font-size: 12px; font-weight: 700; text-transform: uppercase;">${ratingTitle}</span>
      </div>

      ${
        pillarRows
          ? `<h3 style="color: ${PRIMARY}; font-size: 17px; margin: 24px 0 10px; border-bottom: 2px solid ${ACCENT}; padding-bottom: 6px;">5-Pillar Breakdown</h3>
             <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">${pillarRows}</table>`
          : ""
      }

      <div style="background: #f8fbf9; border-left: 4px solid ${PRIMARY}; padding: 14px 16px; border-radius: 4px; margin-bottom: 22px;">
        <strong style="color: ${PRIMARY};">Key Insight:</strong>
        <p style="margin: 6px 0 0; font-size: 14px; line-height: 1.5; color: #2d423f;">${insight}</p>
      </div>

      <h3 style="color: ${PRIMARY}; font-size: 17px; margin: 20px 0 10px;">Recommended Next Steps</h3>
      <ul style="padding-left: 18px; margin: 0 0 24px;">${stepsHtml}</ul>

      <div style="text-align: center; padding: 20px; background: #f4f8f6; border-radius: 10px;">
        <p style="margin: 0 0 14px; font-weight: 700; color: ${PRIMARY}; font-size: 15px;">Ready to turn your score into an actionable AI roadmap?</p>
        <a href="${bookUrl}" style="display: inline-block; background: ${ACCENT}; color: ${PRIMARY}; text-decoration: none; font-weight: 700; padding: 12px 24px; border-radius: 999px; font-size: 14px;">Book Your Free 20-Min Debrief &rarr;</a>
      </div>
    `,
  });

  await sendViaResend(resend, {
    from: getFromEmail(),
    to: [getTeamEmail(), email].filter(Boolean),
    subject: `AI Readiness Assessment Results – ${totalScore}/100 (${readinessLevel})`,
    html,
  });

  return { sent: true };
}

export async function sendShopFulfillmentEmail({
  order,
  siteUrl = "https://axonovaconsulting.co.uk",
  receiptPdfBuffer,
}) {
  const resend = getResendClient();
  if (!resend) return { skipped: true, reason: "RESEND_API_KEY not configured" };

  const downloadBase = `${siteUrl}/api/shop/download/${order.downloadToken}`;
  const receiptUrl = `${siteUrl}/api/shop/receipt/${order.downloadToken}`;

  const itemListHtml = (order.items || [])
    .map(
      (item, index) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #e7eeec;">
          <strong style="color: ${PRIMARY};">${item.title}</strong><br/>
          <span style="font-size: 12px; color: #5b726d;">${item.license === "team" ? "Team Licence (Up to 15 Staff)" : "Individual Licence"} &bull; ${(item.fileFormats || []).join(", ")}</span>
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e7eeec; text-align: right;">
          <a href="${downloadBase}?item=${index}" style="display: inline-block; background: ${ACCENT}; color: ${PRIMARY}; padding: 8px 14px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 13px;">Download</a>
        </td>
      </tr>`
    )
    .join("");

  const html = wrapEmailLayout({
    title: "Your Digital Download Is Ready",
    subtitle: `Order ${order.orderNumber}  •  Instant Digital Delivery`,
    bodyHtml: `
      <p style="font-size: 15px; margin-top: 0;">Thank you for your purchase${order.customerName ? `, <strong>${order.customerName}</strong>` : ""}!</p>
      <p style="font-size: 14px; line-height: 1.6; color: #394d4a;">Your payment of <strong>&pound;${(order.totalPence / 100).toFixed(2)} GBP</strong> has been confirmed. Access your licensed digital resources below (links remain active for <strong>72 hours</strong> / up to <strong>${order.maxDownloads} downloads</strong>):</p>

      <table style="width: 100%; border-collapse: collapse; margin: 20px 0; border: 1px solid #e3ebe8; border-radius: 8px;">
        ${itemListHtml}
      </table>

      <div style="background: #f4f8f6; padding: 14px 16px; border-radius: 8px; margin-bottom: 20px; font-size: 13px; color: #3c534f;">
        <strong>UK VAT Receipt:</strong> Invoice <strong>${order.invoiceNumber}</strong> is attached to this email and available online: <a href="${receiptUrl}" style="color: ${PRIMARY}; font-weight: 700;">Download VAT Receipt (PDF)</a>.
      </div>

      <div style="text-align: center; margin-top: 24px;">
        <a href="${siteUrl}/academy" style="color: ${PRIMARY}; font-weight: 700; text-decoration: none; font-size: 14px;">Explore Axonova AI Academy of London &rarr;</a>
      </div>
    `,
  });

  const attachments = receiptPdfBuffer
    ? [
        {
          filename: `${order.invoiceNumber}.pdf`,
          content: receiptPdfBuffer,
        },
      ]
    : [];

  await sendViaResend(resend, {
    from: getFromEmail(),
    to: order.customerEmail,
    bcc: getTeamEmail(),
    subject: `Your Axonova Digital Download (${order.orderNumber})`,
    html,
    attachments,
  });

  return { sent: true };
}

export async function sendBookingConfirmationEmail({ booking, siteUrl = "https://axonovaconsulting.co.uk" }) {
  const resend = getResendClient();
  if (!resend) return { skipped: true, reason: "RESEND_API_KEY not configured" };

  const html = wrapEmailLayout({
    title: "Your Appointment Is Confirmed",
    subtitle: `Booking Reference ${booking.bookingRef}`,
    bodyHtml: `
      <p style="font-size: 15px; margin-top: 0;">Hello <strong>${booking.name}</strong>,</p>
      <p style="font-size: 15px; line-height: 1.6;">Thank you for booking with Axonova Consulting. Your session details are below:</p>

      <div style="background: #f4f8f6; border: 1px solid #d5e2de; border-radius: 10px; padding: 18px; margin: 20px 0;">
        <p style="margin: 0 0 8px;"><strong>Session:</strong> ${booking.sessionTitle} (${booking.durationMinutes} mins)</p>
        <p style="margin: 0 0 8px;"><strong>Date &amp; Time:</strong> ${booking.scheduledDate} at ${booking.scheduledTimeLondon} (${booking.timezone})</p>
        <p style="margin: 0 0 8px;"><strong>Video Link:</strong> Zoom invite sent to ${booking.email}</p>
        ${booking.pricePence > 0 ? `<p style="margin: 0;"><strong>Fee Paid:</strong> &pound;${(booking.pricePence / 100).toFixed(2)} GBP</p>` : `<p style="margin: 0;"><strong>Fee:</strong> Free Discovery Call</p>`}
      </div>

      ${booking.focusTopic ? `<p style="font-size: 14px; color: #394d4a;"><strong>Focus Topic:</strong> ${booking.focusTopic}</p>` : ""}

      <p style="font-size: 14px; color: #4e6561;">Need to reschedule? Simply reply to this email or visit <a href="${siteUrl}/book" style="color: ${PRIMARY}; font-weight: 700;">axonovaconsulting.co.uk/book</a>.</p>
    `,
  });

  await sendViaResend(resend, {
    from: getFromEmail(),
    to: [booking.email, getTeamEmail()].filter(Boolean),
    subject: `Booking Confirmed: ${booking.sessionTitle} (${booking.scheduledDate} ${booking.scheduledTimeLondon})`,
    html,
  });

  return { sent: true };
}

export async function sendNewsletterDoubleOptInEmail({
  email,
  name,
  confirmUrl,
}) {
  const resend = getResendClient();
  if (!resend) return { skipped: true, reason: "RESEND_API_KEY not configured" };

  const html = wrapEmailLayout({
    title: "Confirm Your Subscription",
    subtitle: "UK GDPR Double Opt-In • Practical AI Briefing",
    bodyHtml: `
      <p style="font-size: 15px; margin-top: 0;">Hello${name ? ` <strong>${name}</strong>` : ""},</p>
      <p style="font-size: 15px; line-height: 1.6;">Thank you for requesting the <strong>Axonova Practical AI Briefing</strong> and our <strong>Free Starter HR Prompt Pack</strong>.</p>
      <p style="font-size: 14px; line-height: 1.6; color: #3c534f;">To comply with UK GDPR &amp; PECR, please confirm your email address using the button below before we send your download link:</p>

      <div style="text-align: center; margin: 26px 0;">
        <a href="${confirmUrl}" style="display: inline-block; background: ${ACCENT}; color: ${PRIMARY}; text-decoration: none; font-weight: 700; padding: 14px 28px; border-radius: 999px; font-size: 15px;">Confirm Subscription &amp; Unlock Starter Pack</a>
      </div>

      <p style="font-size: 12px; color: #647c77;">This link expires in 24 hours. If you did not request this subscription, you can safely ignore this email.</p>
    `,
  });

  await sendViaResend(resend, {
    from: getFromEmail(),
    to: email,
    subject: "Confirm your subscription — Axonova Practical AI Briefing",
    html,
  });

  return { sent: true };
}

export async function sendLeadMagnetWelcomeEmail({
  email,
  name,
  leadMagnetDownloadUrl,
  unsubscribeUrl,
}) {
  const resend = getResendClient();
  if (!resend) return { skipped: true, reason: "RESEND_API_KEY not configured" };

  const html = wrapEmailLayout({
    title: "Your Free Starter HR Prompt Pack Is Ready",
    subtitle: "Welcome to the Axonova Practical AI Briefing",
    bodyHtml: `
      <p style="font-size: 15px; margin-top: 0;">Hello${name ? ` <strong>${name}</strong>` : ""},</p>
      <p style="font-size: 15px; line-height: 1.6;">Your subscription is confirmed! Click below to download your free <strong>Starter HR &amp; Leadership AI Prompt Pack</strong>:</p>
      <div style="text-align: center; margin: 24px 0;">
        <a href="${leadMagnetDownloadUrl}" style="display: inline-block; background: ${ACCENT}; color: ${PRIMARY}; text-decoration: none; font-weight: 700; padding: 13px 26px; border-radius: 999px; font-size: 15px;">Download Starter Prompt Pack (PDF)</a>
      </div>
      <p style="font-size: 12px; color: #647c77; margin-top: 24px;">You can <a href="${unsubscribeUrl}" style="color: ${PRIMARY};">unsubscribe with 1 click</a> at any time.</p>
    `,
  });

  await sendViaResend(resend, {
    from: getFromEmail(),
    to: email,
    subject: "Welcome! Here is your Free Starter HR AI Prompt Pack",
    headers: {
      "List-Unsubscribe": `<${unsubscribeUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
    html,
  });

  return { sent: true };
}
