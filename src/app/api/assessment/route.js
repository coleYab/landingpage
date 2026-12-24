import { NextResponse } from "next/server";
import { computeAssessmentBreakdown } from "@/data/assessment-data";
import { saveAssessmentRecord } from "@/lib/persistence";
import { sendAssessmentResultsEmail } from "@/lib/email";
import { getSiteUrl } from "@/lib/stripe";

export async function POST(request) {
  try {
    const body = await request.json();
    const { userData, answers } = body || {};

    const name = (userData?.name || body?.name || "").trim();
    const email = (userData?.email || body?.email || "").trim().toLowerCase();
    const company = (userData?.company || body?.company || "").trim();
    const marketingOptIn = Boolean(userData?.marketingOptIn);

    if (!answers || typeof answers !== "object" || !name || !email) {
      return NextResponse.json(
        {
          success: false,
          error: "Name, email, and assessment answers are required.",
        },
        { status: 400 }
      );
    }

    const breakdown = computeAssessmentBreakdown(answers);
    const totalScore = breakdown.totalScore;
    const pillarScores = breakdown.pillarScores;
    const rec = breakdown.recommendation;

    const { id, storage } = await saveAssessmentRecord({
      name,
      email,
      company,
      marketingOptIn,
      answers,
      pillarScores,
      totalScore,
      recommendationTitle: rec.title,
      readinessLevel: rec.level,
    });

    const siteUrl = getSiteUrl(request);
    try {
      await sendAssessmentResultsEmail({
        name,
        email,
        company,
        totalScore,
        readinessLevel: rec.level,
        ratingTitle: rec.ratingTitle,
        insight: rec.insight,
        actionSteps: rec.steps,
        pillarScores,
        siteUrl,
      });
    } catch (emailErr) {
      console.error("Failed to send assessment email:", emailErr);
    }

    return NextResponse.json(
      {
        success: true,
        id,
        storage,
        totalScore,
        pillarScores,
        recommendationTitle: rec.title,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in assessment API:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
