"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";

export default function AdminPopup() {
  const { role } = useAuth();
  const router = useRouter();
  const { popup, setPopup } = useData();
  const [title, setTitle] = useState(popup.title);
  const [body, setBody] = useState(popup.body);
  const [enabled, setEnabled] = useState(popup.enabled);

  useEffect(() => {
    if (role !== "super_admin") router.replace("/admin");
  }, [role, router]);
  useEffect(() => {
    setTitle(popup.title);
    setBody(popup.body);
    setEnabled(popup.enabled);
  }, [popup]);

  if (role !== "super_admin") return null;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setPopup({ title, body, enabled });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Exam Popup (Login popup for students)</h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">This message is shown to students once per session when they log in.</p>
      <form onSubmit={handleSave} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
          <span className="text-sm font-medium">Show popup on student login</span>
        </label>
        <input type="text" placeholder="Popup title (e.g. Exam Timetable)" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-4 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <textarea placeholder="Message / exam dates" value={body} onChange={(e) => setBody(e.target.value)} rows={5} className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <button type="submit" className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Save</button>
      </form>
    </div>
  );
}
