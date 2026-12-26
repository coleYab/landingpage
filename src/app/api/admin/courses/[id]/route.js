import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { deleteCourse, updateCourse } from "@/lib/persistence";

export async function PATCH(request, { params }) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await request.json();
    const course = await updateCourse(id, body);
    if (!course) {
      return NextResponse.json(
        { success: false, error: "Course not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, course });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message || "Unable to update course." },
      { status: 400 }
    );
  }
}

export async function DELETE(request, { params }) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const deleted = await deleteCourse(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Course not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, deleted });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message || "Unable to delete course." },
      { status: 400 }
    );
  }
}
