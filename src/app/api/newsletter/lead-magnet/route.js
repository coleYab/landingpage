import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "storage",
      "lead-magnets",
      "hr-starter-prompt-pack.pdf"
    );
    const buffer = await fs.readFile(filePath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Axonova-Starter-HR-AI-Prompt-Pack.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Lead magnet download error:", err);
    return NextResponse.json(
      { error: "Lead magnet file is not available right now." },
      { status: 404 }
    );
  }
}
