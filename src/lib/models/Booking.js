import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    bookingRef: { type: String, required: true, unique: true },
    sessionType: {
      type: String,
      enum: ["discovery", "strategy", "coaching", "corporate"],
      required: true,
    },
    sessionTitle: { type: String, required: true },
    durationMinutes: { type: Number, required: true },
    pricePence: { type: Number, required: true },
    priceGbp: { type: Number, default: 0 },
    currency: { type: String, default: "gbp" },
    scheduledDate: { type: String, required: true },
    scheduledTimeLondon: { type: String, required: true },
    timezone: { type: String, default: "Europe/London" },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    organisation: { type: String, default: "", trim: true },
    focusTopic: { type: String, default: "", trim: true },
    assessmentScore: { type: Number, default: null },
    status: {
      type: String,
      enum: ["pending_payment", "confirmed", "cancelled"],
      default: "pending_payment",
    },
    paymentStatus: {
      type: String,
      enum: ["free_confirmed", "pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    stripeSessionId: { type: String, default: null },
    meetingProvider: { type: String, default: "Zoom" },
    calComBookingUid: { type: String, default: null },
    confirmationEmailSentAt: { type: Date, default: null },
  },
  { timestamps: true }
);

bookingSchema.index(
  { scheduledDate: 1, scheduledTimeLondon: 1 },
  {
    unique: true,
    partialFilterExpression: { status: "confirmed" },
  }
);
bookingSchema.index({
  scheduledDate: 1,
  scheduledTimeLondon: 1,
  status: 1,
  createdAt: 1,
});

export const Booking =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
