import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_COOKIE_OPTIONS,
  createAdminSessionToken,
  isAdminAuthenticated,
  verifyAdminPassword,
} from "@/lib/admin-auth";

const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const failedAttemptsByIp = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  return NextResponse.json(
    { isAdmin },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const now = Date.now();
    const record = failedAttemptsByIp.get(ip);

    if (record && record.resetAt > now && record.count >= MAX_FAILED_ATTEMPTS) {
      const retryAfterSec = Math.ceil((record.resetAt - now) / 1000);
      return NextResponse.json(
        {
          error:
            "Çok fazla hatalı deneme yapıldı. Lütfen 15 dakika sonra tekrar deneyin.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfterSec),
            "Cache-Control": "no-store",
          },
        }
      );
    }

    const body = (await request.json()) as { password?: string };
    const password = body.password ?? "";

    if (!verifyAdminPassword(password)) {
      const nextCount =
        record && record.resetAt > now ? record.count + 1 : 1;
      failedAttemptsByIp.set(ip, {
        count: nextCount,
        resetAt: record && record.resetAt > now ? record.resetAt : now + WINDOW_MS,
      });
      return NextResponse.json(
        { error: "Admin şifresi hatalı." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    failedAttemptsByIp.delete(ip);
    const token = createAdminSessionToken();
    const res = NextResponse.json(
      { ok: true, isAdmin: true },
      { headers: { "Cache-Control": "no-store" } }
    );
    res.cookies.set(ADMIN_COOKIE_NAME, token, ADMIN_COOKIE_OPTIONS);
    return res;
  } catch {
    return NextResponse.json(
      { error: "Giriş işlemi başarısız oldu." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true, isAdmin: false });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    ...ADMIN_COOKIE_OPTIONS,
    maxAge: 0,
  });
  return res;
}
