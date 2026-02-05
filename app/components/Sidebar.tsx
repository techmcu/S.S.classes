"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Only features 1–8 and 10 (exclude 9,11,12,13,14,15,16): Dashboard, Profile, Attendance, Communication, Time Table, Fees, Results, Gallery
const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/profile", label: "My Profile" },
  { href: "/attendance", label: "Attendance" },
  { href: "/communication", label: "Communication" },
  { href: "/timetable", label: "Time Table" },
  { href: "/fees", label: "Fees" },
  { href: "/results", label: "Results" },
  { href: "/gallery", label: "Gallery" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-56 flex-shrink-0 border-r border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900 md:block">
      <nav className="flex flex-col gap-1">
        {navItems.map(({ href, label }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200"
                  : "text-zinc-700 hover:bg-zinc-200 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
