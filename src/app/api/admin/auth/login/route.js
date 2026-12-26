import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = body?.email || "";
    const password = body?.password || "";

    const check = verifyAdminCredentials(email, password);
    if (check.notConfigured) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Admin credentials are not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in .env.local.",
        },
        { status: 503 }
      );
    }

    if (!check.ok) {
      return NextResponse.json(
        { success: false, error: "Invalid admin email or password." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(email);
    const forwardedProto = request.headers.get("x-forwarded-proto");
    const isHttps =
      forwardedProto === "https" ||
      new URL(request.url).protocol === "https:";

    const response = NextResponse.json({
      success: true,
      user: { email: String(email).trim().toLowerCase(), role: "admin" },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to process sign in." },
      { status: 500 }
    );
  }
}
