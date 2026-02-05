// Shared types for API request/response. Matches frontend AuthUser, User, etc.

export type Role = "student" | "super_admin" | "semi_admin" | "teacher";

export type UserProfile = {
  username: string;
  name: string;
  classSection: string;
  admissionNo: string;
  mobile: string;
  dob: string;
  rollNo: string;
  gender: string;
  dateOfAdmission: string;
  studentType: string;
  aadhar: string;
  category: string;
  nationality: string;
  email: string;
  address: string;
  house: string;
  classTeacher: string;
  fatherName: string;
  motherName: string;
  fatherMobile: string;
  motherMobile: string;
  guardianName: string;
  guardianMobile: string;
  guardianRelation: string;
  subjects: string[];
};

export type AuthUserStudent = UserProfile & { role: "student" };
export type AuthUserAdmin = { username: string; name: string; role: "super_admin" | "semi_admin" };
export type AuthUserTeacher = { username: string; name: string; role: "teacher"; assignedClass: string; subject: string };
export type AuthUser = AuthUserStudent | AuthUserAdmin | AuthUserTeacher;

export function studentToApi(s: {
  username: string;
  name: string;
  class_section: string;
  admission_no: string;
  mobile: string;
  dob: string;
  roll_no: string;
  gender: string;
  date_of_admission: string;
  student_type: string;
  aadhar: string;
  category: string;
  nationality: string;
  email: string;
  address: string;
  house: string;
  class_teacher: string;
  father_name: string;
  mother_name: string;
  father_mobile: string;
  mother_mobile: string;
  guardian_name: string;
  guardian_mobile: string;
  guardian_relation: string;
  subjects: string[] | null;
}): AuthUserStudent {
  return {
    role: "student",
    username: s.username,
    name: s.name,
    classSection: s.class_section || "",
    admissionNo: s.admission_no || "",
    mobile: s.mobile || "",
    dob: s.dob || "",
    rollNo: s.roll_no || "",
    gender: s.gender || "",
    dateOfAdmission: s.date_of_admission || "",
    studentType: s.student_type || "Day Scholar",
    aadhar: s.aadhar || "",
    category: s.category || "",
    nationality: s.nationality || "Indian",
    email: s.email || "",
    address: s.address || "",
    house: s.house || "",
    classTeacher: s.class_teacher || "",
    fatherName: s.father_name || "",
    motherName: s.mother_name || "",
    fatherMobile: s.father_mobile || "",
    motherMobile: s.mother_mobile || "",
    guardianName: s.guardian_name || "",
    guardianMobile: s.guardian_mobile || "",
    guardianRelation: s.guardian_relation || "",
    subjects: Array.isArray(s.subjects) ? s.subjects : [],
  };
}
