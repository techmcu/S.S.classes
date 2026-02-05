"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";

export default function AdminSettings() {
  const { role } = useAuth();
  const router = useRouter();
  const { settings, setSettings } = useData();
  const [coachingName, setCoachingName] = useState(settings.coachingName);
  const [session, setSession] = useState(settings.session);

  useEffect(() => {
    if (role !== "super_admin") router.replace("/admin");
  }, [role, router]);
  useEffect(() => {
    setCoachingName(settings.coachingName);
    setSession(settings.session);
  }, [settings]);

  if (role !== "super_admin") return null;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSettings({ coachingName: coachingName.trim() || "S.S. Classes", session: session.trim() || "2025-2026" });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Settings</h1>
      <form onSubmit={handleSave} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Coaching name</label>
        <input type="text" value={coachingName} onChange={(e) => setCoachingName(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <label className="mt-4 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Session</label>
        <input type="text" placeholder="e.g. 2025-2026" value={session} onChange={(e) => setSession(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <button type="submit" className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Save</button>
      </form>
    </div>
  );
}
