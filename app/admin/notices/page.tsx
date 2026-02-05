"use client";

import { useState } from "react";
import { useData } from "../../context/DataContext";

export default function AdminNotices() {
  const { notices, addNotice, deleteNotice } = useData();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [forClass, setForClass] = useState("");

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    addNotice({ title: title.trim(), body: body.trim(), date: new Date().toISOString().slice(0, 10), forClass: forClass.trim() || undefined });
    setTitle("");
    setBody("");
    setForClass("");
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Notices</h1>
      <form onSubmit={handleAdd} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Add Notice</h2>
        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-3 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <textarea placeholder="Body" value={body} onChange={(e) => setBody(e.target.value)} rows={3} className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <input type="text" placeholder="For class (optional)" value={forClass} onChange={(e) => setForClass(e.target.value)} className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
        <button type="submit" className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Add Notice</button>
      </form>
      <div className="space-y-2">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">All Notices</h2>
        {notices.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">No notices yet.</p>
        ) : (
          notices.map((n) => (
            <div key={n.id} className="flex items-start justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{n.title}</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{n.body}</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{n.date} {n.forClass ? ` · ${n.forClass}` : ""}</p>
              </div>
              <button type="button" onClick={() => deleteNotice(n.id)} className="text-sm text-red-600 dark:text-red-400">Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
