import { NextResponse } from "next/server";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getSessionFromRequest } from "@/lib/auth";
import { hashPassword } from "@/lib/auth";

const ALLOWED = ["super_admin"];

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const session = await getSessionFromRequest(req);
  if (!session || !ALLOWED.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id: userId } = await ctx.params;

  const supabase = createServerSupabase();
  const { data: uRow, error } = await supabase.from("users").select("id, username, name").eq("id", userId).eq("role", "teacher").single();
  if (error || !uRow) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const userRow = uRow as { id: string; username: string; name: string };

  const { data: tRow } = await supabase.from("teachers").select("subject, assigned_class").eq("user_id", userId).single();
  const teacherRow = tRow as { subject?: string; assigned_class?: string } | null;
  return NextResponse.json({
    teacher: { userId: userRow.id, username: userRow.username, name: userRow.name, subject: teacherRow?.subject ?? "", assignedClass: teacherRow?.assigned_class ?? "" },
  });
}

export async function PUT(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const session = await getSessionFromRequest(req);
  if (!session || !ALLOWED.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id: userId } = await ctx.params;

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid body" }, { status: 400 }); }

  const supabase = createServerSupabase();
  const { data: userRow } = await supabase.from("users").select("id").eq("id", userId).eq("role", "teacher").single();
  if (!userRow) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (typeof body.name === "string" && body.name.trim()) {
    await supabase.from("users").update({ name: body.name.trim() } as never).eq("id", userId);
  }
  if (typeof body.password === "string" && body.password.trim()) {
    const hash = await hashPassword(body.password.trim());
    await supabase.from("users").update({ password_hash: hash } as never).eq("id", userId);
  }
  if (typeof body.subject === "string" || typeof body.assignedClass === "string") {
    const updates: { subject?: string; assigned_class?: string } = {};
    if (typeof body.subject === "string") updates.subject = body.subject;
    if (typeof body.assignedClass === "string") updates.assigned_class = body.assignedClass;
    await supabase.from("teachers").update(updates as never).eq("user_id", userId);
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const session = await getSessionFromRequest(req);
  if (!session || !ALLOWED.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id: userId } = await ctx.params;

  const supabase = createServerSupabase();
  const { error } = await supabase.from("users").delete().eq("id", userId).eq("role", "teacher");
  if (error) return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
