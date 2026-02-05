import { NextResponse } from "next/server";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { verifyPassword, createToken, getAuthCookieName, getAuthCookieOptions } from "@/lib/auth";
import { studentToApi } from "@/lib/api-types";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ useDemo: true });
  }
  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }
  const username = typeof body.username === "string" ? body.username.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!username || !password) {
    return NextResponse.json({ error: "Username and password required" }, { status: 400 });
  }

  const supabase = createServerSupabase();
  const { data: raw, error: userError } = await supabase
    .from("users")
    .select("id, username, password_hash, role, name")
    .eq("username", username)
    .single();

  if (userError || !raw) {
    return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
  }

  const userRow = raw as { id: string; username: string; password_hash: string; role: string; name: string };
  const ok = await verifyPassword(password, userRow.password_hash);
  if (!ok) {
    return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
  }

  const token = await createToken({
    userId: userRow.id,
    username: userRow.username,
    role: userRow.role,
    name: userRow.name,
  });

  const role = userRow.role as "student" | "super_admin" | "semi_admin" | "teacher";
  let authUser: unknown;

  if (role === "student") {
    const { data: sRow } = await supabase
      .from("students")
      .select("*")
      .eq("user_id", userRow.id)
      .single();
    const studentRow = sRow as Record<string, unknown> | null;
    if (studentRow) {
      const get = (k: string) => (studentRow[k] as string) ?? "";
      const getArr = (k: string) => (Array.isArray(studentRow[k]) ? studentRow[k] as string[] : []) as string[] | null;
      authUser = studentToApi({
        username: userRow.username,
        name: userRow.name,
        class_section: get("class_section"),
        admission_no: get("admission_no"),
        mobile: get("mobile"),
        dob: get("dob"),
        roll_no: get("roll_no"),
        gender: get("gender"),
        date_of_admission: get("date_of_admission"),
        student_type: get("student_type") || "Day Scholar",
        aadhar: get("aadhar"),
        category: get("category"),
        nationality: get("nationality") || "Indian",
        email: get("email"),
        address: get("address"),
        house: get("house"),
        class_teacher: get("class_teacher"),
        father_name: get("father_name"),
        mother_name: get("mother_name"),
        father_mobile: get("father_mobile"),
        mother_mobile: get("mother_mobile"),
        guardian_name: get("guardian_name"),
        guardian_mobile: get("guardian_mobile"),
        guardian_relation: get("guardian_relation"),
        subjects: getArr("subjects"),
      });
    } else {
      authUser = { username: userRow.username, name: userRow.name, role: "student", classSection: "", admissionNo: "", mobile: "", dob: "", rollNo: "", gender: "", dateOfAdmission: "", studentType: "Day Scholar", aadhar: "", category: "", nationality: "Indian", email: "", address: "", house: "", classTeacher: "", fatherName: "", motherName: "", fatherMobile: "", motherMobile: "", guardianName: "", guardianMobile: "", guardianRelation: "", subjects: [] };
    }
  } else if (role === "teacher") {
    const { data: tRow } = await supabase
      .from("teachers")
      .select("subject, assigned_class")
      .eq("user_id", userRow.id)
      .single();
    const teacherRow = tRow as { subject?: string; assigned_class?: string } | null;
    authUser = {
      username: userRow.username,
      name: userRow.name,
      role: "teacher",
      assignedClass: teacherRow?.assigned_class ?? "",
      subject: teacherRow?.subject ?? "",
    };
  } else {
    authUser = { username: userRow.username, name: userRow.name, role };
  }

  const res = NextResponse.json({ user: authUser });
  res.cookies.set(getAuthCookieName(), token, getAuthCookieOptions());
  return res;
}
