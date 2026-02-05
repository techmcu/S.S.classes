import { NextResponse } from "next/server";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getSessionFromRequest } from "@/lib/auth";
import { hashPassword } from "@/lib/auth";

const ALLOWED = ["super_admin"];

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ semiAdmins: [], useDemo: true });
  const session = await getSessionFromRequest();
  if (!session || !ALLOWED.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const supabase = createServerSupabase();
  const { data: users } = await supabase.from("users").select("id, username, name").eq("role", "semi_admin");
  const rows = (users || []) as { id: string; username: string; name: string }[];
  const list = rows.map((u) => ({ userId: u.id, username: u.username, name: u.name, role: "semi_admin" as const }));
  return NextResponse.json({ semiAdmins: list });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const session = await getSessionFromRequest(request);
  if (!session || !ALLOWED.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid body" }, { status: 400 }); }
  const username = String(body.username ?? "").trim();
  const password = String(body.password ?? "").trim();
  const name = String(body.name ?? "").trim();
  if (!username || !password || !name) return NextResponse.json({ error: "Username, password and name required" }, { status: 400 });

  const supabase = createServerSupabase();
  const { data: existing } = await supabase.from("users").select("id").eq("username", username).single();
  if (existing) return NextResponse.json({ error: "Username already exists" }, { status: 409 });

  const passwordHash = await hashPassword(password);
  const { data: newUser, error } = await supabase
    .from("users")
    .insert({ username, password_hash: passwordHash, role: "semi_admin", name } as never)
    .select("id")
    .single();
  if (error || !newUser) return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  return NextResponse.json({ ok: true, userId: (newUser as { id: string }).id });
}
