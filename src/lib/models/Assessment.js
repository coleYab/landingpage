import mongoose from "mongoose";

const pillarScoreSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    score: { type: Number, required: true },
    maxScore: { type: Number, required: true },
    percentage: { type: Number, required: true },
  },
  { _id: false }
);

const assessmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, default: "", trim: true },
    marketingOptIn: { type: Boolean, default: false },
    answers: { type: Object, required: true },
    pillarScores: { type: [pillarScoreSchema], default: [] },
    totalScore: { type: Number, required: true },
    recommendationTitle: { type: String, default: null },
    readinessLevel: { type: String, default: null },
  },
  { timestamps: true }
);

export const Assessment =
  mongoose.models.Assessment || mongoose.model("Assessment", assessmentSchema);
