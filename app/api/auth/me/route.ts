import { NextResponse } from "next/server";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getSessionFromRequest } from "@/lib/auth";
import { studentToApi } from "@/lib/api-types";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ user: null });
  }
  const session = await getSessionFromRequest();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServerSupabase();
  const { data: rawUser, error: userError } = await supabase
    .from("users")
    .select("id, username, role, name")
    .eq("id", session.sub)
    .single();

  if (userError || !rawUser) {
    return NextResponse.json({ error: "User not found" }, { status: 401 });
  }

  const userRow = rawUser as { id: string; username: string; role: string; name: string };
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

  return NextResponse.json({ user: authUser });
}
