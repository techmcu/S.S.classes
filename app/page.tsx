"use client";

import Link from "next/link";
import { useAuth } from "./context/AuthContext";

const news = [
  { date: "05 Feb 2026", title: "Classes IX & XI Date sheet - Annual Examination 2025-26", id: 1 },
  { date: "05 Feb 2026", title: "Classes Nursery, LKG & UKG Date sheet - Annual Examination 2025-26", id: 2 },
  { date: "03 Feb 2026", title: "Classes I–V Date sheet - Annual Examination 2025-26", id: 3 },
];
// Only kept modules: Fee, Communication, Attendance, Results (no Calendar, Food Menu, Request, Library, Transport)
const quickLinks = [
  { href: "/fees", label: "Fee" },
  { href: "/communication", label: "Communication" },
  { href: "/attendance", label: "Attendance" },
  { href: "/results", label: "Results" },
];

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Dashboard</h1>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Student Profile</h2>
          <Link href="/profile" className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
            View All
          </Link>
        </div>
        <div className="mt-4 flex gap-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-2xl font-semibold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-200">
            {user.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-zinc-900 dark:text-zinc-100">{user.name}</p>
            <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/50 dark:text-green-200">Active</span>
            <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
              <span>Class & Section: {user.classSection}</span>
              <span>Admission No.: {user.admissionNo}</span>
              <span>Mobile: {user.mobile}</span>
              <span>DOB: {user.dob}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Circular / News</h2>
            <Link href="/communication" className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
              View All
            </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {news.map((item) => (
              <li key={item.id} className="border-b border-zinc-100 pb-3 last:border-0 dark:border-zinc-800">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">News {item.date}</p>
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 line-clamp-2">{item.title}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Homework / Assignments</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No data available</p>
          <h2 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Time Table</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No data available</p>
          <h2 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Achievement</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No data available</p>
        </section>
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Quick Links</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {quickLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="rounded-lg bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-800 transition-colors hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-200 dark:hover:bg-indigo-900/70">
              {label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
