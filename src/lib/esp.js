import { Resend } from "resend";

/**
 * Syncs a confirmed UK GDPR double opt-in subscriber to configured ESPs
 * (Brevo, Kit, and/or Resend Audiences). Never fails the user flow if an ESP
 * key is omitted or temporarily unreachable; returns synced provider names.
 */
export async function syncConfirmedSubscriberToEsps({ email, name, source }) {
  const synced = [];

  // 1. Brevo (formerly Sendinblue)
  if (process.env.BREVO_API_KEY) {
    try {
      const listId = process.env.BREVO_LIST_ID ? Number(process.env.BREVO_LIST_ID) : undefined;
      const res = await fetch("https://api.brevo.com/v3/contacts", {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          attributes: {
            FIRSTNAME: name || "",
            SOURCE: source || "website",
          },
          ...(listId ? { listIds: [listId] } : {}),
          updateEnabled: true,
        }),
      });
      if (res.ok) synced.push("brevo");
    } catch (err) {
      console.error("Brevo sync error:", err);
    }
  }

  // 2. Kit (formerly ConvertKit)
  if (process.env.KIT_API_KEY && process.env.KIT_FORM_ID) {
    try {
      const res = await fetch(
        `https://api.convertkit.com/v3/forms/${process.env.KIT_FORM_ID}/subscribe`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: process.env.KIT_API_KEY,
            email,
            first_name: name || "",
          }),
        }
      );
      if (res.ok) synced.push("kit");
    } catch (err) {
      console.error("Kit sync error:", err);
    }
  }

  // 3. Resend Audiences
  if (process.env.RESEND_API_KEY && process.env.RESEND_AUDIENCE_ID) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const [firstName, ...rest] = (name || "").trim().split(/\s+/);
      await resend.contacts.create({
        email,
        firstName: firstName || undefined,
        lastName: rest.join(" ") || undefined,
        unsubscribed: false,
        audienceId: process.env.RESEND_AUDIENCE_ID,
      });
      synced.push("resend_audiences");
    } catch (err) {
      console.error("Resend Audience sync error:", err);
    }
  }

  return synced;
}
