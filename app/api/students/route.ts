import { NextResponse } from "next/server";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getSessionFromRequest } from "@/lib/auth";
import { hashPassword } from "@/lib/auth";
import { studentToApi } from "@/lib/api-types";

const ALLOWED_LIST = ["super_admin", "semi_admin", "teacher"];
const ALLOWED_CREATE = ["super_admin", "semi_admin"];

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ students: [], useDemo: true });
  const session = await getSessionFromRequest();
  if (!session || !ALLOWED_LIST.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const supabase = createServerSupabase();
  let users: { id: string; username: string; name: string }[] = [];
  if (session.role === "teacher") {
    const { data: tRow } = await supabase.from("teachers").select("assigned_class").eq("user_id", session.sub).single();
    const assignedClass = (tRow as { assigned_class?: string } | null)?.assigned_class ?? "";
    if (!assignedClass) return NextResponse.json({ students: [] });
    const { data: studentRows } = await supabase.from("students").select("user_id").eq("class_section", assignedClass);
    const userIds = ((studentRows || []) as { user_id: string }[]).map((r) => r.user_id);
    if (userIds.length === 0) return NextResponse.json({ students: [] });
    const { data: userRows } = await supabase.from("users").select("id, username, name").eq("role", "student").in("id", userIds);
    users = (userRows || []) as { id: string; username: string; name: string }[];
  } else {
    const { data: userRows } = await supabase.from("users").select("id, username, name").eq("role", "student");
    users = (userRows || []) as { id: string; username: string; name: string }[];
  }
  if (!users.length) return NextResponse.json({ students: [] });

  const { data: studentsData } = await supabase.from("students").select("*").in("user_id", users.map((u) => u.id));
  const studentsList = (studentsData || []) as Record<string, unknown>[];
  const byUserId = new Map(studentsList.map((s) => [s.user_id as string, s]));

  const get = (s: Record<string, unknown> | undefined, k: string) => (s && (s[k] as string)) ?? "";
  const getArr = (s: Record<string, unknown> | undefined, k: string) => (s && Array.isArray(s[k]) ? s[k] as string[] : []) ?? [];

  const list = users.map((u) => {
    const s = byUserId.get(u.id);
    const student = studentToApi({
      username: u.username,
      name: u.name,
      class_section: get(s, "class_section"),
      admission_no: get(s, "admission_no"),
      mobile: get(s, "mobile"),
      dob: get(s, "dob"),
      roll_no: get(s, "roll_no"),
      gender: get(s, "gender"),
      date_of_admission: get(s, "date_of_admission"),
      student_type: get(s, "student_type") || "Day Scholar",
      aadhar: get(s, "aadhar"),
      category: get(s, "category"),
      nationality: get(s, "nationality") || "Indian",
      email: get(s, "email"),
      address: get(s, "address"),
      house: get(s, "house"),
      class_teacher: get(s, "class_teacher"),
      father_name: get(s, "father_name"),
      mother_name: get(s, "mother_name"),
      father_mobile: get(s, "father_mobile"),
      mother_mobile: get(s, "mother_mobile"),
      guardian_name: get(s, "guardian_name"),
      guardian_mobile: get(s, "guardian_mobile"),
      guardian_relation: get(s, "guardian_relation"),
      subjects: getArr(s, "subjects"),
    });
    return { ...student, userId: u.id };
  });

  return NextResponse.json({ students: list });
}

function toSnake(obj: Record<string, unknown>): Record<string, unknown> {
  const map: Record<string, string> = {
    classSection: "class_section", admissionNo: "admission_no", rollNo: "roll_no",
    dateOfAdmission: "date_of_admission", studentType: "student_type", classTeacher: "class_teacher",
    fatherName: "father_name", motherName: "mother_name", fatherMobile: "father_mobile", motherMobile: "mother_mobile",
    guardianName: "guardian_name", guardianMobile: "guardian_mobile", guardianRelation: "guardian_relation",
  };
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) out[map[k] || k] = v;
  return out;
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const session = await getSessionFromRequest(request);
  if (!session || !ALLOWED_CREATE.includes(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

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
  const { data: newUser, error: userErr } = await supabase
    .from("users")
    .insert({ username, password_hash: passwordHash, role: "student", name } as never)
    .select("id")
    .single();

  if (userErr || !newUser) return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  const newUserId = (newUser as { id: string }).id;

  const studentFields = toSnake({
    classSection: body.classSection ?? "", admissionNo: body.admissionNo ?? "", mobile: body.mobile ?? "",
    dob: body.dob ?? "", rollNo: body.rollNo ?? "", gender: body.gender ?? "", dateOfAdmission: body.dateOfAdmission ?? "",
    studentType: body.studentType ?? "Day Scholar", aadhar: body.aadhar ?? "", category: body.category ?? "",
    nationality: body.nationality ?? "Indian", email: body.email ?? "", address: body.address ?? "", house: body.house ?? "",
    classTeacher: body.classTeacher ?? "", fatherName: body.fatherName ?? "", motherName: body.motherName ?? "",
    fatherMobile: body.fatherMobile ?? "", motherMobile: body.motherMobile ?? "",
    guardianName: body.guardianName ?? "", guardianMobile: body.guardianMobile ?? "", guardianRelation: body.guardianRelation ?? "",
    subjects: Array.isArray(body.subjects) ? body.subjects : [],
  });

  await supabase.from("students").insert({ user_id: newUserId, ...studentFields } as never);
  return NextResponse.json({ ok: true, userId: newUserId });
}
