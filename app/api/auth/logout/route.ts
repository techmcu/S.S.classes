import { NextResponse } from "next/server";
import { getAuthCookieName, getAuthCookieOptions } from "@/lib/auth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  const opts = getAuthCookieOptions();
  res.cookies.set(getAuthCookieName(), "", { ...opts, maxAge: 0 });
  return res;
}
