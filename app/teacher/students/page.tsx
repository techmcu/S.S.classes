"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/app/context/AuthContext";

type StudentRow = { username: string; name: string; rollNo: string; admissionNo: string; mobile: string };

export default function TeacherStudents() {
  const { authUser } = useAuth();
  const teacher = authUser?.role === "teacher" ? authUser : null;
  const assignedClass = teacher?.assignedClass ?? "";
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [useDemo, setUseDemo] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/students", { credentials: "include" });
        const data = await res.json().catch(() => ({}));
        if (!cancelled && data.useDemo && assignedClass) {
          setUseDemo(true);
          const demo: StudentRow[] = assignedClass === "12-D"
            ? [{ username: "1001", name: "Naman Singh", rollNo: "19", admissionNo: "4466", mobile: "7088117326" }]
            : assignedClass === "11-A"
              ? [{ username: "1002", name: "Priya Sharma", rollNo: "12", admissionNo: "4467", mobile: "9876543210" }]
              : [];
          setStudents(demo);
          return;
        }
        if (res.ok && !cancelled) {
          const list = (data.students || []).map((s: StudentRow & { classSection?: string }) => ({
            username: s.username,
            name: s.name,
            rollNo: s.rollNo ?? "",
            admissionNo: s.admissionNo ?? "",
            mobile: s.mobile ?? "",
          }));
          setStudents(list);
        }
      } catch (_) {
        if (!cancelled) setStudents([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [assignedClass]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">My Students</h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">Class: {assignedClass || "—"}</p>
      {useDemo && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
          Database not connected. Showing demo data.
        </p>
      )}
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">Loading…</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Name</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Roll No.</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Admission No.</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Mobile</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-zinc-500 dark:text-zinc-400">
                    No students in this class.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.username} className="border-b border-zinc-100 last:border-0 dark:border-zinc-800">
                    <td className="p-3 font-medium text-zinc-900 dark:text-zinc-100">{s.name}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{s.rollNo}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{s.admissionNo}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{s.mobile}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
