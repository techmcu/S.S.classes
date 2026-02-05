// Minimal types for Supabase tables so API routes type-check without codegen.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type DbUser = {
  id: string;
  username: string;
  password_hash: string;
  role: string;
  name: string;
  created_at?: string;
};

export type DbStudent = {
  id?: string;
  user_id: string;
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
  created_at?: string;
};

export type DbTeacher = {
  id?: string;
  user_id: string;
  subject: string;
  assigned_class: string;
  created_at?: string;
};

export type Database = {
  public: {
    Tables: {
      users: { Row: DbUser; Insert: Partial<DbUser> & Pick<DbUser, "username" | "password_hash" | "role" | "name">; Update: Partial<DbUser> };
      students: { Row: DbStudent; Insert: Partial<DbStudent> & { user_id: string }; Update: Partial<DbStudent> };
      teachers: { Row: DbTeacher; Insert: Partial<DbTeacher> & { user_id: string }; Update: Partial<DbTeacher> };
    };
  };
};
