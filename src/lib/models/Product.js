import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    sku: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    shortDescription: { type: String, required: true },
    format: {
      type: String,
      enum: [
        "Prompt Libraries",
        "Toolkits",
        "Playbooks",
        "Handbooks",
        "Books",
        "Frameworks",
      ],
      required: true,
    },
    functionArea: {
      type: String,
      enum: [
        "HR",
        "Talent Acquisition",
        "L&D",
        "Performance Management",
        "HRBP",
        "Risk Management",
      ],
      required: true,
    },
    individualPriceGbp: { type: Number, required: true },
    teamPriceGbp: { type: Number, required: true },
    fileFormats: { type: [String], default: [] },
    storageKey: { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);
