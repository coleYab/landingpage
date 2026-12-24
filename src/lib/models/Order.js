import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true },
    title: { type: String, required: true },
    format: { type: String, required: true },
    functionArea: { type: String, required: true },
    license: {
      type: String,
      enum: ["individual", "team"],
      default: "individual",
    },
    quantity: { type: Number, required: true, min: 1 },
    unitPricePence: { type: Number, required: true },
    storageKey: { type: String, required: true },
    fileFormats: { type: [String], default: [] },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    invoiceNumber: { type: String, required: true, unique: true },
    stripeSessionId: { type: String, required: true, unique: true },
    stripePaymentIntentId: { type: String, default: null },
    customerEmail: { type: String, required: true, lowercase: true, trim: true },
    customerName: { type: String, default: "" },
    companyName: { type: String, default: "" },
    vatId: { type: String, default: "" },
    currency: { type: String, default: "gbp" },
    subtotalPence: { type: Number, required: true },
    vatPence: { type: Number, default: 0 },
    totalPence: { type: Number, required: true },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "paid",
    },
    paymentMethodLabel: { type: String, default: "Card" },
    items: { type: [orderItemSchema], required: true },
    downloadToken: { type: String, required: true, unique: true },
    tokenExpiresAt: { type: Date, required: true },
    maxDownloads: { type: Number, default: 5 },
    downloadCount: { type: Number, default: 0 },
    marketingOptIn: { type: Boolean, default: false },
    emailSentAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Order =
  mongoose.models.Order || mongoose.model("Order", orderSchema);
