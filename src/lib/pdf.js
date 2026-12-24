import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const TEAL = rgb(11 / 255, 57 / 255, 55 / 255);
const LIME = rgb(169 / 255, 250 / 255, 96 / 255);
const DARK = rgb(24 / 255, 36 / 255, 35 / 255);
const MUTED = rgb(94 / 255, 114 / 255, 111 / 255);
const LIGHT_BG = rgb(244 / 255, 248 / 255, 246 / 255);

function wrapText(text, maxChars = 76) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > maxChars) {
      if (line) lines.push(line);
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Generates a UK VAT Receipt PDF for Digital Shop orders.
 */
export async function generateVatReceiptPdf(order) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Header band
  page.drawRectangle({
    x: 0,
    y: 740,
    width: 595.28,
    height: 102,
    color: TEAL,
  });

  page.drawText("AXONOVA CONSULTING", {
    x: 44,
    y: 796,
    size: 18,
    font: bold,
    color: LIME,
  });
  page.drawText("London, United Kingdom  |  axonovaconsulting.co.uk  |  info@axonovaconsulting.co.uk", {
    x: 44,
    y: 774,
    size: 9.5,
    font,
    color: rgb(0.9, 0.96, 0.94),
  });
  page.drawText("VAT RECEIPT", {
    x: 448,
    y: 792,
    size: 16,
    font: bold,
    color: rgb(1, 1, 1),
  });

  // Meta block
  let y = 702;
  const issueDate = new Date(order.createdAt || Date.now()).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  page.drawText(`Invoice / Receipt No: ${order.invoiceNumber}`, {
    x: 44,
    y,
    size: 11,
    font: bold,
    color: DARK,
  });
  page.drawText(`Order Reference: ${order.orderNumber}`, {
    x: 340,
    y,
    size: 11,
    font,
    color: DARK,
  });
  y -= 18;
  page.drawText(`Date of Supply: ${issueDate}`, {
    x: 44,
    y,
    size: 10,
    font,
    color: MUTED,
  });
  page.drawText(`Payment Method: ${order.paymentMethodLabel || "Stripe (GBP)"}`, {
    x: 340,
    y,
    size: 10,
    font,
    color: MUTED,
  });

  if (process.env.AXONOVA_VAT_NUMBER) {
    y -= 16;
    page.drawText(`Supplier VAT Reg No: ${process.env.AXONOVA_VAT_NUMBER}`, {
      x: 44,
      y,
      size: 10,
      font,
      color: MUTED,
    });
  }

  // Customer block
  y -= 30;
  page.drawRectangle({
    x: 44,
    y: y - 54,
    width: 507,
    height: 66,
    color: LIGHT_BG,
  });
  page.drawText("Billed To:", { x: 56, y: y - 6, size: 10, font: bold, color: TEAL });
  page.drawText(
    `${order.customerName || "Valued Customer"} (${order.customerEmail})`,
    { x: 56, y: y - 24, size: 10, font, color: DARK }
  );
  const b2bLine = [
    order.companyName ? `Organisation: ${order.companyName}` : null,
    order.vatId ? `Customer VAT ID: ${order.vatId}` : null,
  ]
    .filter(Boolean)
    .join("   |   ");
  page.drawText(b2bLine || "Digital Licence Delivery — Instant Download", {
    x: 56,
    y: y - 40,
    size: 9.5,
    font,
    color: MUTED,
  });

  // Table header
  y -= 86;
  page.drawRectangle({ x: 44, y: y - 6, width: 507, height: 24, color: TEAL });
  page.drawText("Item & Licence", { x: 54, y: y + 2, size: 9.5, font: bold, color: LIME });
  page.drawText("Format", { x: 315, y: y + 2, size: 9.5, font: bold, color: LIME });
  page.drawText("Qty", { x: 410, y: y + 2, size: 9.5, font: bold, color: LIME });
  page.drawText("Amount (GBP)", { x: 468, y: y + 2, size: 9.5, font: bold, color: LIME });

  y -= 28;
  for (const item of order.items || []) {
    const licenseLabel =
      item.license === "team" ? "Team Licence (Up to 15 Staff)" : "Individual Licence";
    page.drawText(item.title.slice(0, 44), {
      x: 54,
      y,
      size: 10,
      font: bold,
      color: DARK,
    });
    page.drawText(licenseLabel, {
      x: 54,
      y: y - 13,
      size: 8.5,
      font,
      color: MUTED,
    });
    page.drawText(item.format || "Digital", {
      x: 315,
      y: y - 4,
      size: 9.5,
      font,
      color: DARK,
    });
    page.drawText(String(item.quantity || 1), {
      x: 416,
      y: y - 4,
      size: 9.5,
      font,
      color: DARK,
    });
    const lineTotal = (((item.unitPricePence || 0) * (item.quantity || 1)) / 100).toFixed(2);
    page.drawText(`GBP ${lineTotal}`, {
      x: 472,
      y: y - 4,
      size: 10,
      font: bold,
      color: DARK,
    });
    y -= 38;
  }

  // Totals
  y -= 10;
  page.drawLine({
    start: { x: 330, y: y + 12 },
    end: { x: 551, y: y + 12 },
    thickness: 1,
    color: rgb(0.82, 0.87, 0.86),
  });

  const subtotal = ((order.subtotalPence || 0) / 100).toFixed(2);
  const vat = ((order.vatPence || 0) / 100).toFixed(2);
  const total = ((order.totalPence || 0) / 100).toFixed(2);

  page.drawText("Subtotal:", { x: 360, y: y - 4, size: 10, font, color: MUTED });
  page.drawText(`GBP ${subtotal}`, { x: 472, y: y - 4, size: 10, font, color: DARK });
  page.drawText("VAT (UK):", { x: 360, y: y - 22, size: 10, font, color: MUTED });
  page.drawText(`GBP ${vat}`, { x: 472, y: y - 22, size: 10, font, color: DARK });

  page.drawRectangle({ x: 350, y: y - 52, width: 201, height: 24, color: LIGHT_BG });
  page.drawText("Total Paid:", { x: 360, y: y - 44, size: 11, font: bold, color: TEAL });
  page.drawText(`GBP ${total}`, { x: 468, y: y - 44, size: 11, font: bold, color: TEAL });

  // Footer note
  page.drawText(
    "Digital content supplied for immediate download. Thank you for choosing Axonova Consulting.",
    { x: 44, y: 64, size: 9, font, color: MUTED }
  );

  return Buffer.from(await pdfDoc.save());
}

/**
 * Generates an executive AI Readiness Assessment PDF report.
 */
export async function generateAssessmentReportPdf({
  name,
  company,
  totalScore,
  readinessLevel,
  insight,
  pillarScores = [],
  steps = [],
}) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  page.drawRectangle({ x: 0, y: 735, width: 595.28, height: 107, color: TEAL });
  page.drawText("AXONOVA CONSULTING", { x: 44, y: 798, size: 15, font: bold, color: LIME });
  page.drawText("Organisation AI Readiness Assessment Report", {
    x: 44,
    y: 772,
    size: 18,
    font: bold,
    color: rgb(1, 1, 1),
  });
  page.drawText("axonovaconsulting.co.uk  |  London, UK", {
    x: 44,
    y: 750,
    size: 9.5,
    font,
    color: rgb(0.86, 0.94, 0.91),
  });

  let y = 700;
  page.drawText(`Prepared for: ${name || "Valued Leader"}${company ? ` (${company})` : ""}`, {
    x: 44,
    y,
    size: 11,
    font: bold,
    color: DARK,
  });
  y -= 24;

  // Score Summary Box
  page.drawRectangle({ x: 44, y: y - 58, width: 507, height: 68, color: LIGHT_BG });
  page.drawText(`${totalScore} / 100`, { x: 60, y: y - 24, size: 28, font: bold, color: TEAL });
  page.drawText(readinessLevel || "AI Readiness Profile", {
    x: 180,
    y: y - 16,
    size: 15,
    font: bold,
    color: TEAL,
  });
  const insightLines = wrapText(insight, 62);
  let iy = y - 34;
  for (const line of insightLines.slice(0, 2)) {
    page.drawText(line, { x: 180, y: iy, size: 9.5, font, color: MUTED });
    iy -= 13;
  }

  y -= 92;
  page.drawText("5-Pillar Readiness Breakdown", { x: 44, y, size: 13, font: bold, color: TEAL });
  y -= 22;

  for (const pillar of pillarScores) {
    page.drawText(pillar.name, { x: 44, y, size: 10.5, font: bold, color: DARK });
    page.drawText(`${pillar.percentage}% (${pillar.score}/${pillar.maxScore})`, {
      x: 472,
      y,
      size: 10,
      font: bold,
      color: TEAL,
    });
    page.drawRectangle({
      x: 44,
      y: y - 14,
      width: 507,
      height: 8,
      color: rgb(0.9, 0.93, 0.92),
    });
    page.drawRectangle({
      x: 44,
      y: y - 14,
      width: Math.max(8, (507 * (pillar.percentage || 0)) / 100),
      height: 8,
      color: TEAL,
    });
    y -= 34;
  }

  y -= 10;
  page.drawText("Tailored Recommended Next Steps", {
    x: 44,
    y,
    size: 13,
    font: bold,
    color: TEAL,
  });
  y -= 20;

  for (let i = 0; i < steps.length; i++) {
    const lines = wrapText(`${i + 1}. ${steps[i]}`, 82);
    for (const line of lines) {
      page.drawText(line, { x: 48, y, size: 10, font, color: DARK });
      y -= 15;
    }
    y -= 4;
  }

  page.drawRectangle({ x: 44, y: 54, width: 507, height: 42, color: TEAL });
  page.drawText(
    "Book your free 20-minute Assessment Debrief at axonovaconsulting.co.uk/book",
    { x: 64, y: 71, size: 10.5, font: bold, color: LIME }
  );

  return Buffer.from(await pdfDoc.save());
}

/**
 * Generates clean digital product PDF bytes for seeding private `storage/products/`.
 */
export async function generateDigitalProductPdf({
  title,
  format,
  functionArea,
  shortDescription,
  sampleTitle,
  sampleBody,
  highlights = [],
}) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  page.drawRectangle({ x: 0, y: 690, width: 595.28, height: 152, color: TEAL });
  page.drawText("AXONOVA CONSULTING  |  DIGITAL RESOURCE", {
    x: 44,
    y: 804,
    size: 10.5,
    font: bold,
    color: LIME,
  });
  const titleLines = wrapText(title, 42);
  let ty = 768;
  for (const line of titleLines) {
    page.drawText(line, { x: 44, y: ty, size: 20, font: bold, color: rgb(1, 1, 1) });
    ty -= 24;
  }
  page.drawText(`${format}  •  ${functionArea}  •  Licensed Digital Edition`, {
    x: 44,
    y: 708,
    size: 10,
    font,
    color: LIME,
  });

  let y = 650;
  page.drawText("Executive Overview", { x: 44, y, size: 13, font: bold, color: TEAL });
  y -= 18;
  for (const line of wrapText(shortDescription, 82)) {
    page.drawText(line, { x: 44, y, size: 10.5, font, color: DARK });
    y -= 15;
  }

  y -= 18;
  page.drawText("Included Modules & Practical Assets", {
    x: 44,
    y,
    size: 13,
    font: bold,
    color: TEAL,
  });
  y -= 18;
  for (const item of highlights) {
    for (const line of wrapText(`• ${item}`, 80)) {
      page.drawText(line, { x: 48, y, size: 10, font, color: DARK });
      y -= 14;
    }
    y -= 4;
  }

  y -= 16;
  page.drawRectangle({ x: 44, y: y - 135, width: 507, height: 150, color: LIGHT_BG });
  page.drawText(sampleTitle || "Sample Prompt & Implementation Template", {
    x: 56,
    y: y - 6,
    size: 11,
    font: bold,
    color: TEAL,
  });
  let sy = y - 26;
  for (const line of wrapText(sampleBody, 76).slice(0, 7)) {
    page.drawText(line, { x: 56, y: sy, size: 9.5, font, color: DARK });
    sy -= 14;
  }

  page.drawText(
    "© Axonova Consulting Ltd (axonovaconsulting.co.uk) — Licensed for authorised individual or team use.",
    { x: 44, y: 44, size: 8.5, font, color: MUTED }
  );

  return Buffer.from(await pdfDoc.save());
}
