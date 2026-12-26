import mongoose from "mongoose";

const catalogMetaSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    seededAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const CatalogMeta =
  mongoose.models.CatalogMeta || mongoose.model("CatalogMeta", catalogMetaSchema);
