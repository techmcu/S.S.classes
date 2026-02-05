"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

type TeacherRow = { userId: string; username: string; name: string; subject: string; assignedClass: string };

export default function AdminTeachers() {
  const { role } = useAuth();
  const router = useRouter();
  const [teachers, setTeachers] = useState<TeacherRow[]>([]);
  const [useDemo, setUseDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ username: "", password: "", name: "", subject: "", assignedClass: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (role !== "super_admin") router.replace("/admin");
  }, [role, router]);

  const fetchTeachers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/teachers", { credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError("Failed to load teachers.");
        return;
      }
      if (data.useDemo) {
        setUseDemo(true);
        setTeachers([
          { userId: "d1", username: "teacher1", name: "R. K. Sharma", subject: "Physics", assignedClass: "12-D" },
          { userId: "d2", username: "teacher2", name: "A. Gupta", subject: "Chemistry", assignedClass: "11-A" },
        ]);
        return;
      }
      setUseDemo(false);
      setTeachers(data.teachers || []);
    } catch {
      setError("Failed to load teachers.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (role === "super_admin") fetchTeachers();
  }, [role, fetchTeachers]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.username.trim() || !form.password.trim() || !form.name.trim()) {
      setError("Username, password and name are required.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/teachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          username: form.username.trim(),
          password: form.password.trim(),
          name: form.name.trim(),
          subject: form.subject.trim(),
          assignedClass: form.assignedClass.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to add teacher.");
        return;
      }
      setShowAdd(false);
      setForm({ username: "", password: "", name: "", subject: "", assignedClass: "" });
      fetchTeachers();
    } catch {
      setError("Failed to add teacher.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(userId: string) {
    if (!confirm("Remove this teacher? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/teachers/${userId}`, { method: "DELETE", credentials: "include" });
      if (res.ok) fetchTeachers();
    } catch (_) {}
  }

  if (role !== "super_admin") return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Teachers</h1>
        {!useDemo && (
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
          >
            Add teacher
          </button>
        )}
      </div>
      {useDemo && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
          Database not connected. Showing demo data.
        </p>
      )}
      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
      {showAdd && (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Add teacher</h2>
          <form onSubmit={handleAdd} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Username *</label>
              <input type="text" required value={form.username} onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Password *</label>
              <input type="password" required value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Name *</label>
              <input type="text" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Subject</label>
              <input type="text" value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" placeholder="e.g. Physics" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Assigned class</label>
              <input type="text" value={form.assignedClass} onChange={(e) => setForm((f) => ({ ...f, assignedClass: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" placeholder="e.g. 12-D" />
            </div>
            <div className="flex gap-2 sm:col-span-2">
              <button type="submit" disabled={submitting} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-70">
                {submitting ? "Adding…" : "Add"}
              </button>
              <button type="button" onClick={() => setShowAdd(false)} className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">Loading…</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Username</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Name</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Class</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Subject</th>
                {!useDemo && <th className="p-3 text-right font-medium text-zinc-700 dark:text-zinc-300">Action</th>}
              </tr>
            </thead>
            <tbody>
              {teachers.length === 0 ? (
                <tr>
                  <td colSpan={useDemo ? 4 : 5} className="p-6 text-center text-zinc-500 dark:text-zinc-400">
                    No teachers yet.
                  </td>
                </tr>
              ) : (
                teachers.map((t) => (
                  <tr key={t.userId} className="border-b border-zinc-100 last:border-0 dark:border-zinc-800">
                    <td className="p-3 font-mono text-zinc-900 dark:text-zinc-100">{t.username}</td>
                    <td className="p-3 font-medium text-zinc-900 dark:text-zinc-100">{t.name}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{t.assignedClass}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{t.subject}</td>
                    {!useDemo && (
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(t.userId)}
                          className="rounded-lg px-2 py-1 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                        >
                          Remove
                        </button>
                      </td>
                    )}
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
