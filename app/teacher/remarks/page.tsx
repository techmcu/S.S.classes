"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { DEMO_STUDENTS } from "../../context/AuthContext";

const REMARKS_KEY = "ss_teacher_remarks";
type Remark = { id: string; studentUsername: string; text: string; by: string; date: string };

function loadRemarks(): Remark[] {
  try {
    const s = localStorage.getItem(REMARKS_KEY);
    return s ? JSON.parse(s) : [];
  } catch { return []; }
}

export default function TeacherRemarks() {
  const { authUser } = useAuth();
  const teacher = authUser?.role === "teacher" ? authUser : null;
  const [remarks, setRemarks] = useState<Remark[]>([]);
  const [studentUsername, setStudentUsername] = useState("");
  const [text, setText] = useState("");

  useEffect(() => { setRemarks(loadRemarks()); }, []);

  const students = DEMO_STUDENTS.filter((s) => s.classSection === (teacher?.assignedClass ?? ""));

  function addRemark(e: React.FormEvent) {
    e.preventDefault();
    if (!studentUsername || !text.trim()) return;
    const id = Date.now().toString(36);
    const newR: Remark = { id, studentUsername, text: text.trim(), by: teacher?.name ?? "", date: new Date().toISOString().slice(0, 10) };
    const next = [...loadRemarks(), newR];
    setRemarks(next);
    localStorage.setItem(REMARKS_KEY, JSON.stringify(next));
    setStudentUsername("");
    setText("");
  }

  const myRemarks = remarks.filter((r) => r.by === teacher?.name);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Remarks</h1>
      <form onSubmit={addRemark} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Student</label>
        <select value={studentUsername} onChange={(e) => setStudentUsername(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" required>
          <option value="">Select student</option>
          {students.map((s) => (
            <option key={s.username} value={s.username}>{s.name} ({s.username})</option>
          ))}
        </select>
        <label className="mt-4 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Remark</label>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" required />
        <button type="submit" className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Add Remark</button>
      </form>
      <div>
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Your remarks</h2>
        {myRemarks.length === 0 ? (
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No remarks yet.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {myRemarks.map((r) => (
              <li key={r.id} className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{students.find((s) => s.username === r.studentUsername)?.name ?? r.studentUsername}</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{r.text}</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{r.date}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
