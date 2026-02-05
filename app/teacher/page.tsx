"use client";

import { useAuth } from "../context/AuthContext";
import Link from "next/link";

export default function TeacherDashboard() {
  const { authUser } = useAuth();
  const teacher = authUser?.role === "teacher" ? authUser : null;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Teacher Dashboard</h1>
      {teacher && (
        <p className="text-zinc-600 dark:text-zinc-400">{teacher.name} — {teacher.subject} ({teacher.assignedClass})</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/teacher/students" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">My Students</h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">View students in your class</p>
        </Link>
        <Link href="/teacher/notes" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Notes</h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Add subject notes / info</p>
        </Link>
        <Link href="/teacher/remarks" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Remarks</h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Add remarks for students</p>
        </Link>
      </div>
    </div>
  );
}
