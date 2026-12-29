import { NextResponse } from "next/server";
import { unsubscribeByToken } from "@/lib/persistence";

export async function POST(request) {
  try {
    const { searchParams } = new URL(request.url);
    let token = (searchParams.get("token") || "").trim();
    if (!token) {
      const body = await request.json().catch(() => ({}));
      token = (body?.token || "").trim();
    }
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Unsubscribe token is missing." },
        { status: 400 }
      );
    }

    const updated = await unsubscribeByToken(token);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Subscriber record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      email: updated.email,
    });
  } catch (err) {
    console.error("Unsubscribe error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to process unsubscribe request." },
      { status: 500 }
    );
  }
}
