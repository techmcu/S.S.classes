"use client";

import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import Link from "next/link";

export default function AdminDashboard() {
  const { role } = useAuth();
  const { notices, settings } = useData();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Admin Dashboard</h1>
      <p className="text-zinc-600 dark:text-zinc-400">{settings.coachingName} — {settings.session}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/admin/students" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Students</h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">View and manage students</p>
        </Link>
        {(role === "super_admin") && (
          <>
            <Link href="/admin/teachers" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Teachers</h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Manage teachers</p>
            </Link>
            <Link href="/admin/semi-admins" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Semi Admins</h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Manage semi admins</p>
            </Link>
          </>
        )}
        <Link href="/admin/notices" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Notices</h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{notices.length} notice(s)</p>
        </Link>
        {(role === "super_admin") && (
          <>
            <Link href="/admin/popup" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Exam Popup</h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Set login popup for students</p>
            </Link>
            <Link href="/admin/settings" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Settings</h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Coaching name, session</p>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
