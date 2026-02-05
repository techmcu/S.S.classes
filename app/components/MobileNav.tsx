"use client";

import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/profile", label: "Profile" },
  { href: "/attendance", label: "Attendance" },
  { href: "/communication", label: "Communication" },
  { href: "/timetable", label: "Time Table" },
  { href: "/fees", label: "Fees" },
  { href: "/results", label: "Results" },
  { href: "/gallery", label: "Gallery" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 md:hidden">
      <select
        className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        value={pathname}
        onChange={(e) => { window.location.href = e.target.value; }}
      >
        {navItems.map(({ href, label }) => (
          <option key={href} value={href}>{label}</option>
        ))}
      </select>
    </div>
  );
}
