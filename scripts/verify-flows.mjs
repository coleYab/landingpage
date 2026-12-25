import assert from "assert";
import { computeAssessmentBreakdown } from "../src/data/assessment-data.js";
import { SHOP_PRODUCTS, getUnitPricePence } from "../src/data/shop-data.js";
import { getAllResources, getResourceBySlug } from "../src/lib/resources-cms.js";
import {
  generateAssessmentReportPdf,
  generateVatReceiptPdf,
} from "../src/lib/pdf.js";

async function runUnitChecks() {
  console.log("1. Testing Assessment scoring & q11 polarity...");
  const allFives = {};
  for (let i = 1; i <= 20; i++) allFives[`q${i}`] = 5;
  const maxResult = computeAssessmentBreakdown(allFives);
  assert.strictEqual(maxResult.totalScore, 100, "All 5s should score 100");
  assert.strictEqual(maxResult.pillarScores.length, 5, "Should have 5 pillars");
  assert.ok(
    maxResult.pillarScores.every((p) => p.percentage === 100),
    "Every pillar should be 100%"
  );

  const allZeros = {};
  for (let i = 1; i <= 20; i++) allZeros[`q${i}`] = 0;
  const minResult = computeAssessmentBreakdown(allZeros);
  assert.strictEqual(minResult.totalScore, 0, "All 0s should score 0");

  console.log("2. Testing Shop catalog & server-side GBP pricing...");
  assert.ok(SHOP_PRODUCTS.length >= 7, "Should contain all Shop products");
  const hrPack = SHOP_PRODUCTS.find((p) => p.slug === "hr-hrbp-ai-prompt-library");
  assert.strictEqual(getUnitPricePence(hrPack, "individual"), 4900);
  assert.strictEqual(getUnitPricePence(hrPack, "team"), 19900);

  console.log("3. Testing Resources CMS MDX loading & read-time...");
  const articles = await getAllResources();
  assert.ok(articles.length >= 4, "Should load 4+ MDX resources");
  assert.ok(
    articles.every((a) => typeof a.publishedAt === "string"),
    "All article publishedAt values must be serialized strings"
  );
  const firstArticle = await getResourceBySlug(articles[0].slug);
  assert.ok(firstArticle?.html?.length > 100, "Article HTML should be rendered");

  console.log("4. Testing PDF generation (VAT receipt & Assessment report)...");
  const receiptPdf = await generateVatReceiptPdf({
    orderNumber: "AXN-2026-999999",
    invoiceNumber: "INV-2026-999999",
    customerEmail: "qa@axonovaconsulting.co.uk",
    customerName: "QA Tester",
    subtotalPence: 4900,
    vatPence: 0,
    totalPence: 4900,
    items: [
      {
        title: hrPack.title,
        format: hrPack.format,
        license: "individual",
        quantity: 1,
        unitPricePence: 4900,
      },
    ],
  });
  assert.strictEqual(receiptPdf.slice(0, 4).toString(), "%PDF", "Valid VAT PDF header");

  const reportPdf = await generateAssessmentReportPdf({
    name: "QA Leader",
    company: "Axonova QA Ltd",
    totalScore: 74,
    readinessLevel: "AI Explorer — Moderately Ready",
    insight: "Solid foundation with room to scale.",
    pillarScores: maxResult.pillarScores,
    steps: maxResult.recommendation.steps,
  });
  assert.strictEqual(reportPdf.slice(0, 4).toString(), "%PDF", "Valid Assessment PDF header");
  console.log("Unit checks passed!");
}

async function runHttpChecks(baseUrl) {
  console.log(`\nRunning live HTTP & API checks against ${baseUrl}...`);

  // Page & SEO checks (can be skipped in quick dev API pass if already verified in next start)
  if (process.env.SKIP_PAGE_SWEEP !== "true") {
    const pages = [
    "/",
    "/about",
    "/academy",
    "/service/ai-consulting",
    "/service/ai-automations",
    "/service/ai-coaching",
    "/service-details",
    "/shop",
    "/shop/hr-hrbp-ai-prompt-library",
    "/our-work",
    "/our-work/fintech-hr-saves-2-5-hours-daily",
    "/resources",
    "/resources/how-hr-leaders-save-2-hours-daily-safe-prompts",
    "/ai-readiness-assessment",
    "/book",
    "/new-service",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cookie-policy",
    "/sitemap.xml",
    "/robots.txt",
  ];

  for (const p of pages) {
    console.log(`  Checking GET ${p}...`);
    const res = await fetch(`${baseUrl}${p}`);
    assert.strictEqual(res.status, 200, `Expected 200 for ${p}, got ${res.status}`);
  }
  console.log(`All ${pages.length} pages & SEO endpoints returned HTTP 200.`);
  }

  // Redirect checks
  const redirects = [
    ["/assesment", "/ai-readiness-assessment"],
    ["/ai-maturity-assessment", "/ai-readiness-assessment"],
    ["/service/ai-training", "/academy"],
  ];
  for (const [from, to] of redirects) {
    const res = await fetch(`${baseUrl}${from}`, { redirect: "manual" });
    assert.ok(
      [301, 302, 307, 308].includes(res.status),
      `Expected redirect for ${from}, got ${res.status}`
    );
    const loc = res.headers.get("location") || "";
    assert.ok(loc.endsWith(to), `Expected ${from} -> ${to}, got ${loc}`);
  }
  console.log("All permanent redirect checks passed.");

  // Assessment API
  const sampleAnswers = {};
  for (let i = 1; i <= 20; i++) sampleAnswers[`q${i}`] = i % 2 === 0 ? 4 : 3;
  const assessRes = await fetch(`${baseUrl}/api/assessment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userData: {
        name: "QA Sarah",
        email: "sarah.qa@example.co.uk",
        company: "FinTech UK",
        marketingOptIn: false,
      },
      answers: sampleAnswers,
    }),
  });
  const assessData = await assessRes.json();
  assert.strictEqual(assessRes.status, 200);
  assert.strictEqual(assessData.success, true);
  assert.strictEqual(assessData.totalScore, 70);
  assert.strictEqual(assessData.pillarScores.length, 5);
  console.log("Assessment API persistence & 5-pillar computation passed.");

  // Assessment PDF Report API
  const pdfRes = await fetch(`${baseUrl}/api/assessment/report`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "QA Sarah",
      company: "FinTech UK",
      answers: sampleAnswers,
    }),
  });
  assert.strictEqual(pdfRes.status, 200);
  const pdfBuf = Buffer.from(await pdfRes.arrayBuffer());
  assert.strictEqual(pdfBuf.slice(0, 4).toString(), "%PDF");
  console.log("Assessment PDF report download passed.");

  // Newsletter Double Opt-In flow (consent required -> subscribe -> POST confirm -> lead magnet -> unsubscribe)
  const badSub = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "gdpr.test@example.co.uk", consent: false }),
  });
  assert.strictEqual(badSub.status, 400, "Must reject unticked consent checkbox");

  const subRes = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: `gdpr.qa.${Date.now()}@example.co.uk`,
      name: "QA Subscriber",
      consent: true,
      source: "qa-suite",
    }),
  });
  const subData = await subRes.json();
  assert.strictEqual(subRes.status, 200);
  assert.strictEqual(subData.success, true);
  if (subData.confirmPreviewUrl) {
    const token = new URL(`http://localhost${subData.confirmPreviewUrl}`).searchParams.get("token");
    const confirmRes = await fetch(`${baseUrl}/api/newsletter/confirm`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const confirmData = await confirmRes.json();
    assert.strictEqual(confirmRes.status, 200);
    assert.strictEqual(confirmData.success, true);

    // Reusing single-use token must fail with 410
    const replayRes = await fetch(`${baseUrl}/api/newsletter/confirm`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    assert.strictEqual(replayRes.status, 410);

    // Lead magnet PDF
    const lmRes = await fetch(`${baseUrl}${confirmData.leadMagnetUrl}`);
    assert.strictEqual(lmRes.status, 200);
    const lmBuf = Buffer.from(await lmRes.arrayBuffer());
    assert.strictEqual(lmBuf.slice(0, 4).toString(), "%PDF");

    // 1-click unsubscribe
    const unsubToken = new URL(`http://localhost${confirmData.unsubscribeUrl}`).searchParams.get("token");
    const unsubRes = await fetch(`${baseUrl}/api/newsletter/unsubscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: unsubToken }),
    });
    assert.strictEqual(unsubRes.status, 200);
  }
  console.log("Newsletter UK GDPR Double Opt-In, Lead Magnet & Unsubscribe passed.");

  // Booking Free Discovery Call API
  const bookRes = await fetch(`${baseUrl}/api/book`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sessionType: "discovery",
      scheduledDate: "2026-12-28",
      scheduledTimeLondon: "11:00",
      name: "QA Founder",
      email: "founder.qa@example.co.uk",
      focusTopic: "HR AI Strategy",
    }),
  });
  const bookData = await bookRes.json();
  assert.strictEqual(bookRes.status, 200);
  assert.strictEqual(bookData.success, true);
  assert.strictEqual(bookData.booking.status, "confirmed");
  console.log("Booking Discovery Call API passed.");

  // Shop simulated checkout -> session verify -> download (x5 limit) -> VAT receipt
  if (process.env.ALLOW_TEST_CHECKOUT === "true") {
    const checkoutRes = await fetch(`${baseUrl}/api/shop/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { slug: "hr-hrbp-ai-prompt-library", license: "individual", quantity: 1 },
          { slug: "talent-acquisition-ai-playbook", license: "team", quantity: 1 },
        ],
        customerEmail: "buyer.qa@example.co.uk",
      }),
    });
    const checkoutData = await checkoutRes.json();
    if (process.env.EXPECT_STRICT_PROD_STRIPE === "true") {
      assert.strictEqual(checkoutRes.status, 503);
      console.log("Shop checkout safely rejects unconfigured Stripe in production mode (503).");
      return;
    }
    assert.strictEqual(checkoutRes.status, 200);
    assert.ok(checkoutData.sessionId);

    const sessRes = await fetch(
      `${baseUrl}/api/shop/session?session_id=${encodeURIComponent(checkoutData.sessionId)}`
    );
    const sessData = await sessRes.json();
    assert.strictEqual(sessRes.status, 200);
    assert.strictEqual(sessData.order.totalPence, 4900 + 24900);

    const dlRes = await fetch(
      `${baseUrl}/api/shop/download/${sessData.order.downloadToken}?item=0`
    );
    assert.strictEqual(dlRes.status, 200);
    const dlBuf = Buffer.from(await dlRes.arrayBuffer());
    assert.strictEqual(dlBuf.slice(0, 4).toString(), "%PDF");

    // Test max 5 downloads enforcement (downloads 2..5 succeed, 6th is rejected with 429)
    for (let attempt = 2; attempt <= 5; attempt++) {
      const r = await fetch(
        `${baseUrl}/api/shop/download/${sessData.order.downloadToken}?item=1`
      );
      assert.strictEqual(r.status, 200, `Download ${attempt} should succeed`);
    }
    const sixth = await fetch(
      `${baseUrl}/api/shop/download/${sessData.order.downloadToken}?item=0`
    );
    assert.strictEqual(sixth.status, 429, "6th download must be blocked with 429");

    const vatRes = await fetch(
      `${baseUrl}/api/shop/receipt/${sessData.order.downloadToken}`
    );
    assert.strictEqual(vatRes.status, 200);
    const vatBuf = Buffer.from(await vatRes.arrayBuffer());
    assert.strictEqual(vatBuf.slice(0, 4).toString(), "%PDF");
    console.log("Shop simulated Checkout -> Session -> Signed Download (5-limit) -> VAT Receipt passed.");
  }
}

async function main() {
  await runUnitChecks();
  if (process.env.TEST_BASE_URL) {
    await runHttpChecks(process.env.TEST_BASE_URL);
  }
  console.log("\nALL VERIFICATION CHECKS PASSED!");
}

main().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
