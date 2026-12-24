import { NextResponse } from "next/server";
import { computeAssessmentBreakdown } from "@/data/assessment-data";
import { generateAssessmentReportPdf } from "@/lib/pdf";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, company, answers } = body || {};

    if (!answers || typeof answers !== "object") {
      return NextResponse.json({ error: "Assessment answers required" }, { status: 400 });
    }

    const breakdown = computeAssessmentBreakdown(answers);
    const pdfBuffer = await generateAssessmentReportPdf({
      name,
      company,
      totalScore: breakdown.totalScore,
      readinessLevel: breakdown.recommendation.title,
      insight: breakdown.recommendation.insight,
      pillarScores: breakdown.pillarScores,
      steps: breakdown.recommendation.steps,
    });

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Axonova-AI-Readiness-Report.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Assessment PDF error:", err);
    return NextResponse.json({ error: "Unable to generate report PDF" }, { status: 500 });
  }
}
