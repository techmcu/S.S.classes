"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type User = {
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

export type AdminUser = { username: string; name: string; role: "super_admin" | "semi_admin" };
export type TeacherUser = { username: string; name: string; role: "teacher"; assignedClass: string; subject: string };
export type AuthUser = (User & { role: "student" }) | AdminUser | TeacherUser;

export function isStudent(u: AuthUser): u is User & { role: "student" } {
  return u.role === "student";
}

const DEMO_STUDENTS: (User & { password: string })[] = [
  { username: "1001", password: "1001", name: "Naman Singh", classSection: "12-D", admissionNo: "4466", mobile: "7088117326", dob: "18-07-2006", rollNo: "19", gender: "Boy", dateOfAdmission: "19-03-2012", studentType: "Day Scholar", aadhar: "806153061714", category: "SC", nationality: "Indian", email: "naman.s@example.com", address: "AE-2, 220 KV S/S Hydel Colony, Ram Nagar, Roorkee", house: "TAGORE", classTeacher: "Mr. R. K. Sharma", fatherName: "Rajesh Singh", motherName: "Sunita Singh", fatherMobile: "9876543210", motherMobile: "9876543211", guardianName: "Rajesh Singh", guardianMobile: "9876543210", guardianRelation: "Father", subjects: ["Physics", "Chemistry", "Mathematics", "English", "Computer Science"] },
  { username: "1002", password: "1002", name: "Priya Sharma", classSection: "11-A", admissionNo: "4467", mobile: "9876543210", dob: "12-03-2007", rollNo: "12", gender: "Girl", dateOfAdmission: "01-04-2018", studentType: "Day Scholar", aadhar: "812345678901", category: "General", nationality: "Indian", email: "priya.s@example.com", address: "Sector 5, Roorkee", house: "SHIVAJI", classTeacher: "Ms. A. Gupta", fatherName: "Suresh Sharma", motherName: "Meera Sharma", fatherMobile: "9123456780", motherMobile: "9123456781", guardianName: "Suresh Sharma", guardianMobile: "9123456780", guardianRelation: "Father", subjects: ["Physics", "Chemistry", "Biology", "English", "Hindi"] },
  { username: "1003", password: "1003", name: "Rahul Verma", classSection: "10-B", admissionNo: "4468", mobile: "9123456789", dob: "05-11-2008", rollNo: "08", gender: "Boy", dateOfAdmission: "15-03-2019", studentType: "Day Scholar", aadhar: "823456789012", category: "OBC", nationality: "Indian", email: "rahul.v@example.com", address: "Civil Lines, Roorkee", house: "TAGORE", classTeacher: "Mr. P. Singh", fatherName: "Amit Verma", motherName: "Kavita Verma", fatherMobile: "9988776650", motherMobile: "9988776651", guardianName: "Amit Verma", guardianMobile: "9988776650", guardianRelation: "Father", subjects: ["Mathematics", "Science", "Social Science", "English", "Hindi"] },
  { username: "1004", password: "1004", name: "Anjali Gupta", classSection: "12-C", admissionNo: "4469", mobile: "9988776655", dob: "22-09-2006", rollNo: "05", gender: "Girl", dateOfAdmission: "10-04-2016", studentType: "Day Scholar", aadhar: "834567890123", category: "General", nationality: "Indian", email: "anjali.g@example.com", address: "Rajpur Road, Roorkee", house: "NEHRU", classTeacher: "Ms. S. Dixit", fatherName: "Vikram Gupta", motherName: "Pooja Gupta", fatherMobile: "9876123450", motherMobile: "9876123451", guardianName: "Vikram Gupta", guardianMobile: "9876123450", guardianRelation: "Father", subjects: ["Accountancy", "Business Studies", "Economics", "English", "Mathematics"] },
  { username: "1005", password: "1005", name: "Vikram Singh", classSection: "9-A", admissionNo: "4470", mobile: "9876123456", dob: "15-01-2009", rollNo: "22", gender: "Boy", dateOfAdmission: "20-03-2021", studentType: "Day Scholar", aadhar: "845678901234", category: "SC", nationality: "Indian", email: "vikram.s@example.com", address: "Cantt Area, Roorkee", house: "SHIVAJI", classTeacher: "Mr. D. Joshi", fatherName: "Sanjay Singh", motherName: "Reema Singh", fatherMobile: "9765432100", motherMobile: "9765432101", guardianName: "Sanjay Singh", guardianMobile: "9765432100", guardianRelation: "Father", subjects: ["Mathematics", "Science", "English", "Hindi", "Sanskrit"] },
];

const DEMO_ADMINS: (AdminUser & { password: string })[] = [
  { username: "admin", password: "admin123", name: "Super Admin", role: "super_admin" },
  { username: "semiadmin", password: "semi123", name: "Semi Admin", role: "semi_admin" },
];

const DEMO_TEACHERS: (TeacherUser & { password: string })[] = [
  { username: "teacher1", password: "t1pass", name: "R. K. Sharma", role: "teacher", assignedClass: "12-D", subject: "Physics" },
  { username: "teacher2", password: "t2pass", name: "A. Gupta", role: "teacher", assignedClass: "11-A", subject: "Chemistry" },
];

type AuthContextType = {
  authUser: AuthUser | null;
  role: "student" | "super_admin" | "semi_admin" | "teacher" | null;
  user: User | null;
  login: (username: string, password: string) => Promise<false | "student" | "super_admin" | "semi_admin" | "teacher">;
  logout: () => Promise<void>;
  isStudent: (u: AuthUser) => u is User & { role: "student" };
};

const AuthContext = createContext<AuthContextType | null>(null);
const STORAGE_KEY = "ss_classes_user";

function getStoredRole(): AuthUser | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    if (parsed.role === "student") {
      const found = DEMO_STUDENTS.find((d) => d.username === parsed.username);
      if (found) { const { password: _p, ...rest } = found; return { ...rest, role: "student" as const }; }
    }
    if (parsed.role === "super_admin" || parsed.role === "semi_admin") {
      const found = DEMO_ADMINS.find((d) => d.username === parsed.username);
      if (found) { const { password: _p, ...rest } = found; return rest; }
    }
    if (parsed.role === "teacher") {
      const found = DEMO_TEACHERS.find((d) => d.username === parsed.username);
      if (found) { const { password: _p, ...rest } = found; return rest; }
    }
  } catch (_) {}
  return null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timeout = setTimeout(() => {
      if (!cancelled) {
        setAuthUser(getStoredRole());
        setMounted(true);
      }
    }, 2500);
    (async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        if (cancelled) return;
        if (res.ok) {
          const data = await res.json().catch(() => ({}));
          setAuthUser(data.user ?? getStoredRole());
        } else {
          setAuthUser(getStoredRole());
        }
      } catch {
        if (!cancelled) setAuthUser(getStoredRole());
      } finally {
        if (!cancelled) {
          clearTimeout(timeout);
          setMounted(true);
        }
      }
    })();
    return () => { cancelled = true; clearTimeout(timeout); };
  }, []);

  const login = useCallback(async (username: string, password: string): Promise<false | "student" | "super_admin" | "semi_admin" | "teacher"> => {
    const u = username.trim();
    const p = password.trim();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: u, password: p }),
      });
      if (res.ok) {
        const data = await res.json();
        const found = data.user as AuthUser;
        if (found) {
          setAuthUser(found);
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(found)); } catch (_) {}
          return found.role;
        }
      }
    } catch (_) {}
    let found: AuthUser | null = null;
    const student = DEMO_STUDENTS.find((d) => d.username === u && d.password === p);
    if (student) { const { password: _p, ...rest } = student; found = { ...rest, role: "student" }; }
    if (!found) {
      const admin = DEMO_ADMINS.find((d) => d.username === u && d.password === p);
      if (admin) { const { password: _p, ...rest } = admin; found = rest; }
    }
    if (!found) {
      const teacher = DEMO_TEACHERS.find((d) => d.username === u && d.password === p);
      if (teacher) { const { password: _p, ...rest } = teacher; found = rest; }
    }
    if (!found) return false;
    setAuthUser(found);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(found)); } catch (_) {}
    return found.role;
  }, []);

  const logout = useCallback(async () => {
    try { await fetch("/api/auth/logout", { method: "POST", credentials: "include" }); } catch (_) {}
    setAuthUser(null);
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  }, []);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100 dark:bg-zinc-950">
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  const user = authUser && authUser.role === "student" ? (authUser as User & { role: "student" }) : null;
  return (
    <AuthContext.Provider value={{ authUser, role: authUser?.role ?? null, user, login, logout, isStudent }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { DEMO_STUDENTS, DEMO_ADMINS, DEMO_TEACHERS };
