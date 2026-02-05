"use client";

import { useState } from "react";
import { useData } from "../context/DataContext";

const news = [
  { date: "05 Feb 2026", title: "Classes IX & XI Date sheet - Annual Examination 2025-26", id: 1 },
  { date: "05 Feb 2026", title: "Classes Nursery, LKG & UKG Date sheet - Annual Examination 2025-26", id: 2 },
  { date: "03 Feb 2026", title: "Classes I–V Date sheet - Annual Examination 2025-26", id: 3 },
  { date: "21 Nov 2025", title: "KINDERGARTEN NEWSLETTER", id: 4 },
];

const mailItems = [
  { from: "S.S. Classes Admin", subject: "Fee reminder for February 2026", date: "01 Feb 2026", read: false },
  { from: "Class Teacher", subject: "PTM schedule update", date: "28 Jan 2026", read: true },
];

const smsHistory = [
  { msg: "Your attendance for Jan 2026 is 94%. Keep it up! — S.S. Classes", date: "01 Feb 2026" },
  { msg: "Fee of Rs 2500 due by 10 Feb. Pay online. — S.S. Classes", date: "05 Jan 2026" },
];

const remarks = [
  { by: "Class Teacher", text: "Good performance in unit test. Focus on Chemistry practicals.", date: "20 Jan 2026" },
  { by: "Physics Teacher", text: "Improvement in assignments. Keep submitting on time.", date: "15 Jan 2026" },
];

export default function Communication() {
  const { notices } = useData();
  const [tab, setTab] = useState<"news" | "mail" | "sms" | "feedback" | "discussion" | "achievement" | "ptm" | "remarks" | "reports">("news");

  const tabs = [
    { id: "news" as const, label: "Circular / News" },
    { id: "mail" as const, label: "Mail Box" },
    { id: "sms" as const, label: "SMS History" },
    { id: "feedback" as const, label: "Feedback" },
    { id: "discussion" as const, label: "Discussion Board" },
    { id: "achievement" as const, label: "Achievement" },
    { id: "ptm" as const, label: "PTM" },
    { id: "remarks" as const, label: "Remarks" },
    { id: "reports" as const, label: "Other Reports" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Communication</h1>

      <div className="flex gap-2">
        <input type="search" placeholder="Search..." className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100" />
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === id ? "bg-indigo-600 text-white" : "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "news" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Notice Board / Circular / News</h2>
          <ul className="mt-4 space-y-4">
            {notices.map((n) => (
              <li key={n.id} className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900 dark:bg-amber-900/20">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{n.date}{n.forClass ? ` · ${n.forClass}` : ""}</p>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{n.title}</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{n.body}</p>
              </li>
            ))}
            {news.map((item) => (
              <li key={item.id} className="border-b border-zinc-100 pb-4 last:border-0 dark:border-zinc-800">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">News {item.date}</p>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{item.title}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "mail" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Mail Box</h2>
          <ul className="mt-4 space-y-3">
            {mailItems.map((m, i) => (
              <li key={i} className={`rounded-lg border p-3 ${m.read ? "border-zinc-200 dark:border-zinc-700" : "border-indigo-200 bg-indigo-50/50 dark:border-indigo-900 dark:bg-indigo-900/20"}`}>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{m.date}</p>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{m.from}</p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">{m.subject}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "sms" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">SMS History</h2>
          <ul className="mt-4 space-y-3">
            {smsHistory.map((s, i) => (
              <li key={i} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-700">
                <p className="text-sm text-zinc-800 dark:text-zinc-200">{s.msg}</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{s.date}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "feedback" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Feedback</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Share your suggestions or concerns with the coaching.</p>
          <textarea placeholder="Type your feedback here..." rows={4} className="mt-4 w-full rounded-lg border border-zinc-300 bg-white p-3 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
          <button type="button" className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Submit Feedback</button>
        </section>
      )}

      {tab === "discussion" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Discussion Board</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No topics yet. Your teacher may start discussions here.</p>
        </section>
      )}

      {tab === "achievement" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Achievement</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No data available</p>
        </section>
      )}

      {tab === "ptm" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Parent–Teacher Meeting (PTM)</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Next PTM: 15 Feb 2026, 10:00 AM – 1:00 PM. Venue: S.S. Classes main hall.</p>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Please bring your parent to discuss progress.</p>
        </section>
      )}

      {tab === "remarks" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Remarks</h2>
          <ul className="mt-4 space-y-3">
            {remarks.map((r, i) => (
              <li key={i} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-700">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{r.by} — {r.date}</p>
                <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">{r.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "reports" && (
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Other Reports</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No additional reports available.</p>
        </section>
      )}
    </div>
  );
}
