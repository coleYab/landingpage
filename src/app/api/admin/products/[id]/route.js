import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { deleteProduct, updateProduct } from "@/lib/persistence";

export async function PATCH(request, { params }) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await request.json();
    const product = await updateProduct(id, body);
    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, product });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message || "Unable to update product." },
      { status: 400 }
    );
  }
}

export async function DELETE(request, { params }) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const deleted = await deleteProduct(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Product not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, deleted });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message || "Unable to delete product." },
      { status: 400 }
    );
  }
}
