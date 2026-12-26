import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { createProduct, getAllProducts } from "@/lib/persistence";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const products = await getAllProducts({ includeInactive: true });
    return NextResponse.json(
      { success: true, products },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Admin get products error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to load products." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const product = await createProduct(body);
    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message || "Unable to create product." },
      { status: 400 }
    );
  }
}
