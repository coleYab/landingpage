export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID || "G-933ZPDQHR4";

export const COOKIE_CONSENT_KEY = "axonova_cookie_consent_v1";

export function hasAnalyticsConsent() {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed?.analytics);
  } catch {
    return false;
  }
}

export function clearAnalyticsCookies() {
  if (typeof document === "undefined") return;
  try {
    const names = document.cookie
      .split(";")
      .map((part) => part.split("=")[0]?.trim())
      .filter((name) => name && (name === "_ga" || name === "_gid" || name.startsWith("_ga_")));
    const hostParts = window.location.hostname.split(".");
    const domains = ["", window.location.hostname];
    if (hostParts.length >= 2) {
      domains.push(`.${hostParts.slice(-2).join(".")}`);
    }
    for (const name of names) {
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; path=/;${domain ? ` domain=${domain};` : ""}`;
      }
    }
  } catch {
    // Ignore cookie clearing errors
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export function trackThinkificOutbound({ courseSlug, courseTitle, priceGbp }) {
  trackEvent("thinkific_course_click", {
    event_category: "academy",
    course_slug: courseSlug,
    course_title: courseTitle,
    value: priceGbp,
    currency: "GBP",
  });
}

export function trackShopAddToBasket({ slug, title, license, priceGbp, quantity = 1 }) {
  trackEvent("add_to_cart", {
    currency: "GBP",
    value: priceGbp * quantity,
    items: [
      {
        item_id: `${slug}-${license}`,
        item_name: title,
        item_variant: license,
        price: priceGbp,
        quantity,
      },
    ],
  });
}

export function trackShopCheckout({ items, totalGbp }) {
  trackEvent("begin_checkout", {
    currency: "GBP",
    value: totalGbp,
    items: items.map((item) => ({
      item_id: `${item.slug}-${item.license}`,
      item_name: item.title,
      item_variant: item.license,
      price: item.unitPriceGbp,
      quantity: item.quantity,
    })),
  });
}

export function trackShopPurchase({ orderNumber, totalGbp, items = [] }) {
  trackEvent("purchase", {
    transaction_id: orderNumber,
    currency: "GBP",
    value: totalGbp,
    items,
  });
}

export function trackAssessmentComplete({ totalScore, readinessLevel }) {
  trackEvent("assessment_completed", {
    event_category: "lead_generation",
    score: totalScore,
    readiness_level: readinessLevel,
  });
}

export function trackBookingConfirmed({ sessionId, sessionTitle, priceGbp }) {
  trackEvent("booking_confirmed", {
    event_category: "consultation",
    session_id: sessionId,
    session_title: sessionTitle,
    value: priceGbp,
    currency: "GBP",
  });
}

export function trackNewsletterSubscribe({ source }) {
  trackEvent("newsletter_subscribe_requested", {
    event_category: "email_capture",
    source,
  });
}
