import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  getAdminConfig,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const config = getAdminConfig();
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = verifyAdminSessionToken(token);

  if (!session) {
    return NextResponse.json(
      {
        authenticated: false,
        configured: config.configured,
      },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    {
      authenticated: true,
      configured: config.configured,
      user: { email: session.email, role: session.role },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
