import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { createCourse, getAllCourses } from "@/lib/persistence";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const courses = await getAllCourses({ includeInactive: true });
    return NextResponse.json(
      { success: true, courses },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Admin get courses error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to load courses." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const course = await createCourse(body);
    return NextResponse.json({ success: true, course }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message || "Unable to create course." },
      { status: 400 }
    );
  }
}
