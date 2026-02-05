import { NextResponse } from "next/server";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getSessionFromRequest } from "@/lib/auth";
import { hashPassword } from "@/lib/auth";
import { studentToApi } from "@/lib/api-types";

const ALLOWED = ["super_admin", "semi_admin"];

function toSnake(obj: Record<string, unknown>): Record<string, unknown> {
  const map: Record<string, string> = {
    classSection: "class_section",
    admissionNo: "admission_no",
    rollNo: "roll_no",
    dateOfAdmission: "date_of_admission",
    studentType: "student_type",
    classTeacher: "class_teacher",
    fatherName: "father_name",
    motherName: "mother_name",
    fatherMobile: "father_mobile",
    motherMobile: "mother_mobile",
    guardianName: "guardian_name",
    guardianMobile: "guardian_mobile",
    guardianRelation: "guardian_relation",
  };
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    out[map[k] || k] = v;
  }
  return out;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const session = await getSessionFromRequest(_request);
  if (!session || !ALLOWED.includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id: userId } = await params;

  const supabase = createServerSupabase();
  const { data: userRow, error: uErr } = await supabase
    .from("users")
    .select("id, username, name, role")
    .eq("id", userId)
    .eq("role", "student")
    .single();

  if (uErr || !userRow) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const user = userRow as { id: string; username: string; name: string; role: string };

  const { data: sRow } = await supabase
    .from("students")
    .select("*")
    .eq("user_id", userId)
    .single();
  const studentRow = sRow as Record<string, unknown> | null;

  const get = (row: Record<string, unknown>, k: string) => (row[k] as string) ?? "";
  const getArr = (row: Record<string, unknown>, k: string) => (Array.isArray(row[k]) ? row[k] as string[] : []) as string[] | null;

  const s = studentRow
    ? studentToApi({
        username: user.username,
        name: user.name,
        class_section: get(studentRow, "class_section"),
        admission_no: get(studentRow, "admission_no"),
        mobile: get(studentRow, "mobile"),
        dob: get(studentRow, "dob"),
        roll_no: get(studentRow, "roll_no"),
        gender: get(studentRow, "gender"),
        date_of_admission: get(studentRow, "date_of_admission"),
        student_type: get(studentRow, "student_type") || "Day Scholar",
        aadhar: get(studentRow, "aadhar"),
        category: get(studentRow, "category"),
        nationality: get(studentRow, "nationality") || "Indian",
        email: get(studentRow, "email"),
        address: get(studentRow, "address"),
        house: get(studentRow, "house"),
        class_teacher: get(studentRow, "class_teacher"),
        father_name: get(studentRow, "father_name"),
        mother_name: get(studentRow, "mother_name"),
        father_mobile: get(studentRow, "father_mobile"),
        mother_mobile: get(studentRow, "mother_mobile"),
        guardian_name: get(studentRow, "guardian_name"),
        guardian_mobile: get(studentRow, "guardian_mobile"),
        guardian_relation: get(studentRow, "guardian_relation"),
        subjects: getArr(studentRow, "subjects"),
      })
    : studentToApi({
        username: user.username,
        name: user.name,
        class_section: "",
        admission_no: "",
        mobile: "",
        dob: "",
        roll_no: "",
        gender: "",
        date_of_admission: "",
        student_type: "Day Scholar",
        aadhar: "",
        category: "",
        nationality: "Indian",
        email: "",
        address: "",
        house: "",
        class_teacher: "",
        father_name: "",
        mother_name: "",
        father_mobile: "",
        mother_mobile: "",
        guardian_name: "",
        guardian_mobile: "",
        guardian_relation: "",
        subjects: [],
      });

  return NextResponse.json({ student: s });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const session = await getSessionFromRequest(request);
  if (!session || !ALLOWED.includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id: userId } = await params;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const supabase = createServerSupabase();
  const { data: userRow } = await supabase
    .from("users")
    .select("id")
    .eq("id", userId)
    .eq("role", "student")
    .single();

  if (!userRow) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (typeof body.name === "string" && body.name.trim()) {
    await supabase.from("users").update({ name: body.name.trim() } as never).eq("id", userId);
  }
  if (typeof body.password === "string" && body.password.trim()) {
    const hash = await hashPassword(body.password.trim());
    await supabase.from("users").update({ password_hash: hash } as never).eq("id", userId);
  }

  const studentFields = toSnake({
    classSection: body.classSection,
    admissionNo: body.admissionNo,
    mobile: body.mobile,
    dob: body.dob,
    rollNo: body.rollNo,
    gender: body.gender,
    dateOfAdmission: body.dateOfAdmission,
    studentType: body.studentType,
    aadhar: body.aadhar,
    category: body.category,
    nationality: body.nationality,
    email: body.email,
    address: body.address,
    house: body.house,
    classTeacher: body.classTeacher,
    fatherName: body.fatherName,
    motherName: body.motherName,
    fatherMobile: body.fatherMobile,
    motherMobile: body.motherMobile,
    guardianName: body.guardianName,
    guardianMobile: body.guardianMobile,
    guardianRelation: body.guardianRelation,
    subjects: body.subjects,
  });
  const filtered = Object.fromEntries(Object.entries(studentFields).filter(([, v]) => v !== undefined));

  const { data: existingStudent } = await supabase
    .from("students")
    .select("id")
    .eq("user_id", userId)
    .single();

  if (existingStudent) {
    await supabase.from("students").update(filtered as never).eq("user_id", userId);
  } else {
    await supabase.from("students").insert({ user_id: userId, ...filtered } as never);
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const session = await getSessionFromRequest(_request);
  if (!session || !ALLOWED.includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id: userId } = await params;

  const supabase = createServerSupabase();
  const { error } = await supabase.from("users").delete().eq("id", userId).eq("role", "student");

  if (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
