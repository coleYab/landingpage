import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: "", trim: true },
    company: { type: String, default: "", trim: true },
    service: { type: String, default: "General Inquiry", trim: true },
    requestedModules: { type: String, default: "", trim: true },
    preferredDate: { type: String, default: "", trim: true },
    message: { type: String, default: "", trim: true },
    totalScore: { type: Number, default: null },
    recommendationTitle: { type: String, default: null },
    source: { type: String, default: "website", trim: true },
    emailNotificationSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Contact =
  mongoose.models.Contact || mongoose.model("Contact", contactSchema);
