import { NextResponse } from "next/server";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getSessionFromRequest } from "@/lib/auth";
import { hashPassword } from "@/lib/auth";

const ALLOWED = ["super_admin"];

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ teachers: [], useDemo: true });
  const session = await getSessionFromRequest();
  if (!session || !ALLOWED.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const supabase = createServerSupabase();
  const { data: userRows } = await supabase.from("users").select("id, username, name").eq("role", "teacher");
  const users = (userRows || []) as { id: string; username: string; name: string }[];
  if (!users.length) return NextResponse.json({ teachers: [] });

  const { data: teacherRows } = await supabase.from("teachers").select("user_id, subject, assigned_class").in("user_id", users.map((u) => u.id));
  const teachersList = (teacherRows || []) as { user_id: string; subject?: string; assigned_class?: string }[];
  const byUserId = new Map(teachersList.map((t) => [t.user_id, t]));

  const list = users.map((u) => {
    const t = byUserId.get(u.id);
    return { userId: u.id, username: u.username, name: u.name, subject: t?.subject ?? "", assignedClass: t?.assigned_class ?? "" };
  });
  return NextResponse.json({ teachers: list });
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
  const subject = String(body.subject ?? "").trim();
  const assignedClass = String(body.assignedClass ?? "").trim();
  if (!username || !password || !name) return NextResponse.json({ error: "Username, password and name required" }, { status: 400 });

  const supabase = createServerSupabase();
  const { data: existing } = await supabase.from("users").select("id").eq("username", username).single();
  if (existing) return NextResponse.json({ error: "Username already exists" }, { status: 409 });

  const passwordHash = await hashPassword(password);
  const { data: newUser, error: userErr } = await supabase
    .from("users")
    .insert({ username, password_hash: passwordHash, role: "teacher", name } as never)
    .select("id")
    .single();
  if (userErr || !newUser) return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  const newUserId = (newUser as { id: string }).id;
  await supabase.from("teachers").insert({ user_id: newUserId, subject, assigned_class: assignedClass } as never);
  return NextResponse.json({ ok: true, userId: newUserId });
}
