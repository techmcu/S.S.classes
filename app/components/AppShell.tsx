"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import Header from "./Header";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import AdminLayout from "./AdminLayout";
import TeacherLayout from "./TeacherLayout";
import LoginPopup from "./LoginPopup";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { authUser, role } = useAuth();

  const isLoginPage = pathname === "/login";
  const isAdminArea = pathname.startsWith("/admin");
  const isTeacherArea = pathname.startsWith("/teacher");

  useEffect(() => {
    if (!authUser && !isLoginPage) {
      router.replace("/login");
      return;
    }
    if (authUser && isLoginPage) {
      if (role === "super_admin" || role === "semi_admin") router.replace("/admin");
      else if (role === "teacher") router.replace("/teacher");
      else router.replace("/");
      return;
    }
    if (authUser && !isLoginPage) {
      if ((role === "super_admin" || role === "semi_admin") && !isAdminArea) router.replace("/admin");
      else if (role === "teacher" && !isTeacherArea) router.replace("/teacher");
      else if (role === "student" && (isAdminArea || isTeacherArea)) router.replace("/");
    }
  }, [authUser, role, isLoginPage, isAdminArea, isTeacherArea, router]);

  if (!authUser && !isLoginPage) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100 dark:bg-zinc-950">
        <p className="text-zinc-500">Redirecting to login...</p>
      </div>
    );
  }

  if (isLoginPage) return <>{children}</>;

  if (role === "super_admin" || role === "semi_admin") {
    return <AdminLayout>{children}</AdminLayout>;
  }
  if (role === "teacher") {
    return <TeacherLayout>{children}</TeacherLayout>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-100 dark:bg-zinc-950">
      <LoginPopup />
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex flex-1 flex-col overflow-auto p-6">
          <div className="mb-4"><MobileNav /></div>
          <div className="flex-1">{children}</div>
          <footer className="mt-8 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Powered by <span className="font-medium text-zinc-500 dark:text-zinc-400">techmcu</span></p>
          </footer>
        </main>
      </div>
    </div>
  );
}
