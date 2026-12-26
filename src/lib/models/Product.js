import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true },
    format: { type: String, required: true, default: "Prompt Libraries" },
    functionArea: { type: String, required: true, default: "HR" },
    secondaryFunctions: { type: [String], default: [] },
    badge: { type: String, default: "Instant Download" },
    individualPriceGbp: { type: Number, required: true, min: 0 },
    teamPriceGbp: { type: Number, required: true, min: 0 },
    rating: { type: Number, default: 4.9, min: 0, max: 5 },
    reviewCount: { type: Number, default: 1, min: 0 },
    fileFormats: { type: [String], default: ["Instant PDF"] },
    storageKey: {
      type: String,
      required: true,
      default: "hr-hrbp-ai-prompt-library.pdf",
    },
    coverTheme: { type: String, default: "dark-lime" },
    sampleTitle: { type: String, default: "" },
    sampleBody: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    active: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);
