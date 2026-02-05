"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/app/context/AuthContext";

type StudentRow = {
  userId?: string;
  username: string;
  name: string;
  classSection: string;
  admissionNo: string;
  mobile: string;
};

export default function AdminStudents() {
  const { role } = useAuth();
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [useDemo, setUseDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ username: "", password: "", name: "", classSection: "", admissionNo: "", mobile: "" });
  const [submitting, setSubmitting] = useState(false);

  const canManage = role === "super_admin" || role === "semi_admin";

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/students", { credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError("Failed to load students.");
        return;
      }
      if (data.useDemo) {
        setUseDemo(true);
        setStudents([
          { username: "1001", name: "Naman Singh", classSection: "12-D", admissionNo: "4466", mobile: "7088117326" },
          { username: "1002", name: "Priya Sharma", classSection: "11-A", admissionNo: "4467", mobile: "9876543210" },
          { username: "1003", name: "Rahul Verma", classSection: "10-B", admissionNo: "4468", mobile: "9123456789" },
          { username: "1004", name: "Anjali Gupta", classSection: "12-C", admissionNo: "4469", mobile: "9988776655" },
          { username: "1005", name: "Vikram Singh", classSection: "9-A", admissionNo: "4470", mobile: "9876123456" },
        ]);
        return;
      }
      setUseDemo(false);
      setStudents((data.students || []).map((s: StudentRow & { userId?: string }) => ({ userId: s.userId, username: s.username, name: s.name, classSection: s.classSection, admissionNo: s.admissionNo, mobile: s.mobile })));
    } catch {
      setError("Failed to load students.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.username.trim() || !form.password.trim() || !form.name.trim()) {
      setError("Username, password and name are required.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          username: form.username.trim(),
          password: form.password.trim(),
          name: form.name.trim(),
          classSection: form.classSection.trim(),
          admissionNo: form.admissionNo.trim(),
          mobile: form.mobile.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to add student.");
        return;
      }
      setShowAdd(false);
      setForm({ username: "", password: "", name: "", classSection: "", admissionNo: "", mobile: "" });
      fetchStudents();
    } catch {
      setError("Failed to add student.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(userId: string) {
    if (!confirm("Remove this student? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/students/${userId}`, { method: "DELETE", credentials: "include" });
      if (res.ok) fetchStudents();
    } catch (_) {}
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Students</h1>
        {canManage && !useDemo && (
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
          >
            Add student
          </button>
        )}
      </div>
      {useDemo && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
          Database not connected. Showing demo data. Add students after setting up Supabase.
        </p>
      )}
      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
      {showAdd && (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Add student</h2>
          <form onSubmit={handleAdd} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Username *</label>
              <input type="text" required value={form.username} onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" placeholder="e.g. 1006" />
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
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Class</label>
              <input type="text" value={form.classSection} onChange={(e) => setForm((f) => ({ ...f, classSection: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" placeholder="e.g. 12-D" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Admission No.</label>
              <input type="text" value={form.admissionNo} onChange={(e) => setForm((f) => ({ ...f, admissionNo: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Mobile</label>
              <input type="text" value={form.mobile} onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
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
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Admission No.</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Mobile</th>
                {canManage && !useDemo && <th className="p-3 text-right font-medium text-zinc-700 dark:text-zinc-300">Action</th>}
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={canManage && !useDemo ? 6 : 5} className="p-6 text-center text-zinc-500 dark:text-zinc-400">
                    No students yet. Add one to get started.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.username} className="border-b border-zinc-100 last:border-0 dark:border-zinc-800">
                    <td className="p-3 font-mono text-zinc-900 dark:text-zinc-100">{s.username}</td>
                    <td className="p-3 font-medium text-zinc-900 dark:text-zinc-100">{s.name}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{s.classSection}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{s.admissionNo}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{s.mobile}</td>
                    {canManage && !useDemo && (
                      <td className="p-3 text-right">
                        {s.userId ? (
                          <button
                            type="button"
                            onClick={() => { if (s.userId) handleDelete(s.userId); }}
                            className="rounded-lg px-2 py-1 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                          >
                            Remove
                          </button>
                        ) : null}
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
