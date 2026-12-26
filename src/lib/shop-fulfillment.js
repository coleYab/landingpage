import crypto from "crypto";
import { getUnitPricePence } from "@/data/shop-data";
import {
  createOrGetOrderIdempotent,
  findOrderBySessionId,
  getProductBySlug,
} from "./persistence";
import { generateVatReceiptPdf } from "./pdf";
import { sendShopFulfillmentEmail } from "./email";

function makeRefNumbers() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomInt(100000, 999999);
  return {
    orderNumber: `AXN-${year}-${suffix}`,
    invoiceNumber: `INV-${year}-${suffix}`,
  };
}

export async function fulfillShopCheckoutSession(session, siteUrl) {
  const existing = await findOrderBySessionId(session.id);
  if (existing) {
    return existing;
  }

  let parsedItems = [];
  try {
    parsedItems = JSON.parse(session.metadata?.itemsJson || "[]");
  } catch {
    parsedItems = [];
  }

  const orderItems = (
    await Promise.all(
      parsedItems.map(async (raw) => {
        const product = await getProductBySlug(raw.slug, { includeInactive: true });
        if (!product) return null;
        const license = raw.license === "team" ? "team" : "individual";
        const quantity = Math.max(1, Math.min(20, Number(raw.quantity) || 1));
        return {
          slug: product.slug,
          title: product.title,
          format: product.format,
          functionArea: product.functionArea,
          license,
          quantity,
          unitPricePence: getUnitPricePence(product, license),
          storageKey: product.storageKey,
          fileFormats: product.fileFormats,
        };
      })
    )
  ).filter(Boolean);

  if (orderItems.length === 0) {
    throw new Error("No valid shop items found on Stripe session metadata");
  }

  const computedSubtotalPence = orderItems.reduce(
    (sum, item) => sum + item.unitPricePence * item.quantity,
    0
  );

  const totalPence =
    typeof session.amount_total === "number"
      ? session.amount_total
      : computedSubtotalPence;
  const subtotalPence =
    typeof session.amount_subtotal === "number"
      ? session.amount_subtotal
      : computedSubtotalPence;
  const vatPence = session.total_details?.amount_tax || 0;

  const customerEmail =
    session.customer_details?.email ||
    session.customer_email ||
    "customer@example.com";
  const customerName = session.customer_details?.name || "";
  const vatId =
    session.customer_details?.tax_ids?.[0]?.value ||
    session.metadata?.vatId ||
    "";

  const { orderNumber, invoiceNumber } = makeRefNumbers();
  const downloadToken = crypto.randomBytes(24).toString("hex");
  const tokenExpiresAt = new Date(Date.now() + 72 * 60 * 60 * 1000);

  const { order, created } = await createOrGetOrderIdempotent({
    orderNumber,
    invoiceNumber,
    stripeSessionId: session.id,
    stripePaymentIntentId:
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id || null,
    customerEmail,
    customerName,
    vatId,
    currency: (session.currency || "gbp").toLowerCase(),
    subtotalPence,
    vatPence,
    totalPence,
    paymentStatus: "paid",
    paymentMethodLabel: session.payment_method_types?.[0]
      ? session.payment_method_types[0].toUpperCase()
      : "Stripe (GBP)",
    items: orderItems,
    downloadToken,
    tokenExpiresAt,
    maxDownloads: 5,
    downloadCount: 0,
  });

  if (created) {
    try {
      const receiptPdfBuffer = await generateVatReceiptPdf(order);
      await sendShopFulfillmentEmail({
        order,
        siteUrl,
        receiptPdfBuffer,
      });
    } catch (emailErr) {
      console.error("Failed to send shop fulfillment email:", emailErr);
    }
  }

  return order;
}
