"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

const teacherNav = [
  { href: "/teacher", label: "Dashboard" },
  { href: "/teacher/students", label: "My Students" },
  { href: "/teacher/notes", label: "Notes" },
  { href: "/teacher/remarks", label: "Remarks" },
];

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { authUser, logout } = useAuth();
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-zinc-100 dark:bg-zinc-950">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-6 dark:border-zinc-800 dark:bg-zinc-900">
        <Link href="/teacher" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-sm">SS</div>
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">S.S. Classes — Teacher</span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500 dark:text-zinc-400">{authUser?.name}</span>
          <button type="button" onClick={() => { logout(); router.push("/login"); }} className="rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 dark:bg-red-900/30 dark:text-red-300">Logout</button>
        </div>
      </header>
      <div className="flex flex-1">
        <aside className="hidden w-56 border-r border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900 md:block">
          <nav className="flex flex-col gap-1">
            {teacherNav.map(({ href, label }) => (
              <Link key={href} href={href} className={`rounded-lg px-3 py-2 text-sm font-medium ${pathname === href ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200" : "text-zinc-700 hover:bg-zinc-200 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}>
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="flex flex-1 flex-col overflow-auto p-6">
        <div className="flex-1">{children}</div>
        <footer className="mt-8 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Powered by <span className="font-medium text-zinc-500 dark:text-zinc-400">techmcu</span></p>
        </footer>
      </main>
      </div>
    </div>
  );
}
