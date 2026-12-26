import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, default: "all" },
    tracks: { type: [String], default: ["all"] },
    badge: { type: String, default: "Self-Paced • Certificate" },
    badgeTone: { type: String, default: "neutral" },
    featured: { type: Boolean, default: false },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true },
    modulesCount: { type: Number, default: 4, min: 1 },
    duration: { type: String, default: "4 Hours" },
    level: { type: String, default: "All Business Teams" },
    priceGbp: { type: Number, required: true, min: 0 },
    priceSuffix: { type: String, default: "" },
    thinkificPath: { type: String, required: true, default: "/courses" },
    outcomes: { type: [String], default: [] },
    active: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Course =
  mongoose.models.Course || mongoose.model("Course", courseSchema);
