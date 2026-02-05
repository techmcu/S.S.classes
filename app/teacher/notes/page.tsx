"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

const NOTES_KEY = "ss_teacher_notes";
type Note = { id: string; title: string; content: string; subject: string; forClass: string; date: string };

function loadNotes(): Note[] {
  try {
    const s = localStorage.getItem(NOTES_KEY);
    return s ? JSON.parse(s) : [];
  } catch { return []; }
}

export default function TeacherNotes() {
  const { authUser } = useAuth();
  const teacher = authUser?.role === "teacher" ? authUser : null;
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => { setNotes(loadNotes()); }, []);

  function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const id = Date.now().toString(36);
    const newNote: Note = {
      id,
      title: title.trim(),
      content: content.trim(),
      subject: teacher?.subject ?? "",
      forClass: teacher?.assignedClass ?? "",
      date: new Date().toISOString().slice(0, 10),
    };
    const next = [...loadNotes(), newNote];
    setNotes(next);
    localStorage.setItem(NOTES_KEY, JSON.stringify(next));
    setTitle("");
    setContent("");
  }

  const myNotes = notes.filter((n) => n.subject === teacher?.subject && n.forClass === teacher?.assignedClass);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Notes</h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">Subject: {teacher?.subject} · Class: {teacher?.assignedClass}</p>
      <form onSubmit={addNote} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} rows={4} className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <button type="submit" className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Add Note</button>
      </form>
      <div>
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Your notes</h2>
        {myNotes.length === 0 ? (
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No notes yet.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {myNotes.map((n) => (
              <li key={n.id} className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{n.title}</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{n.content}</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{n.date}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
