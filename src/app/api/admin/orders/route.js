import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { getAllBookings, getAllOrders } from "@/lib/persistence";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const [orders, bookings] = await Promise.all([
      getAllOrders(),
      getAllBookings(),
    ]);
    return NextResponse.json(
      { success: true, orders, bookings },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Admin orders list error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to fetch orders." },
      { status: 500 }
    );
  }
}
