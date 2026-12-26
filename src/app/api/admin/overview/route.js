import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import {
  getAdminDashboardStats,
  listAvailableProductStorageFiles,
} from "@/lib/persistence";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { errorResponse } = await requireAdminSession(request);
  if (errorResponse) return errorResponse;

  try {
    const [stats, storageFiles] = await Promise.all([
      getAdminDashboardStats(),
      listAvailableProductStorageFiles(),
    ]);
    return NextResponse.json(
      { success: true, stats, storageFiles },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Admin overview error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to load admin overview." },
      { status: 500 }
    );
  }
}
