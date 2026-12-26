import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { updateOrderStatus } from "@/lib/persistence";

export async function PATCH(request, { params }) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await request.json();
    const updated = await updateOrderStatus(id, body?.paymentStatus);

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Order not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, order: updated });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message || "Unable to update order." },
      { status: 400 }
    );
  }
}
