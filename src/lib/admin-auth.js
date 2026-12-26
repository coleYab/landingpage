import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "axonova_admin_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

export function getAdminConfig() {
  const email = (process.env.ADMIN_EMAIL || "admin@axonovaconsulting.co.uk")
    .trim()
    .toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  const secret = process.env.ADMIN_SESSION_SECRET || "";

  if (!password || !secret) {
    return {
      configured: false,
      email,
      password: "",
      secret: "",
    };
  }

  return {
    configured: true,
    email,
    password,
    secret,
  };
}

function timingSafeEqualString(a, b) {
  const hashA = crypto.createHash("sha256").update(String(a)).digest();
  const hashB = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyAdminCredentials(inputEmail, inputPassword) {
  const config = getAdminConfig();
  if (!config.configured) {
    return { ok: false, notConfigured: true };
  }

  const normalizedInputEmail = String(inputEmail || "").trim().toLowerCase();
  const emailMatch = timingSafeEqualString(normalizedInputEmail, config.email);
  const passwordMatch = timingSafeEqualString(
    String(inputPassword || ""),
    config.password
  );

  return { ok: emailMatch && passwordMatch, notConfigured: false };
}

export function createAdminSessionToken(email) {
  const config = getAdminConfig();
  if (!config.configured) {
    throw new Error("Admin session secret is not configured");
  }

  const now = Date.now();
  const payload = {
    email: String(email).trim().toLowerCase(),
    role: "admin",
    iat: now,
    exp: now + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf-8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", config.secret)
    .update(payloadB64)
    .digest("base64url");

  return `${payloadB64}.${signature}`;
}

export function verifyAdminSessionToken(token) {
  const config = getAdminConfig();
  if (!config.configured || !token || typeof token !== "string") {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) return null;

  const expectedSig = crypto
    .createHmac("sha256", config.secret)
    .update(payloadB64)
    .digest("base64url");

  if (!timingSafeEqualString(providedSig, expectedSig)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf-8")
    );
    if (
      !payload ||
      payload.role !== "admin" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Date.now()
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSessionFromCookies() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return verifyAdminSessionToken(token);
  } catch {
    return null;
  }
}

export async function requireAdminSession(request) {
  const cookieToken = request?.cookies?.get?.(ADMIN_COOKIE_NAME)?.value;
  const session = cookieToken
    ? verifyAdminSessionToken(cookieToken)
    : await getAdminSessionFromCookies();

  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { success: false, error: "Unauthorized. Please sign in as admin." },
        { status: 401 }
      ),
    };
  }

  return { session, errorResponse: null };
}
