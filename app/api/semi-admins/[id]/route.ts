import { NextResponse } from "next/server";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getSessionFromRequest } from "@/lib/auth";
import { hashPassword } from "@/lib/auth";

const ALLOWED = ["super_admin"];

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const session = await getSessionFromRequest(request);
  if (!session || !ALLOWED.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id: userId } = await params;

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid body" }, { status: 400 }); }

  const supabase = createServerSupabase();
  const { data: userRow } = await supabase.from("users").select("id").eq("id", userId).eq("role", "semi_admin").single();
  if (!userRow) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (typeof body.name === "string" && body.name.trim()) {
    await supabase.from("users").update({ name: body.name.trim() } as never).eq("id", userId);
  }
  if (typeof body.password === "string" && body.password.trim()) {
    const hash = await hashPassword(body.password.trim());
    await supabase.from("users").update({ password_hash: hash } as never).eq("id", userId);
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const session = await getSessionFromRequest(_request);
  if (!session || !ALLOWED.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id: userId } = await params;

  const supabase = createServerSupabase();
  const { error } = await supabase.from("users").delete().eq("id", userId).eq("role", "semi_admin");
  if (error) return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
