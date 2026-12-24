import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: { type: String, default: "", trim: true },
    source: { type: String, default: "website", trim: true },
    leadMagnet: { type: String, default: "hr-starter-prompt-pack" },
    consentGiven: { type: Boolean, required: true },
    consentText: { type: String, required: true },
    consentTimestamp: { type: Date, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "unsubscribed"],
      default: "pending",
    },
    confirmTokenHash: { type: String, default: null },
    confirmTokenExpiresAt: { type: Date, default: null },
    confirmedAt: { type: Date, default: null },
    unsubscribeToken: { type: String, required: true, unique: true },
    unsubscribedAt: { type: Date, default: null },
    espSyncedProviders: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Subscriber =
  mongoose.models.Subscriber || mongoose.model("Subscriber", subscriberSchema);
