"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

const POPUP_DISMISSED_KEY = "ss_popup_dismissed";

export default function LoginPopup() {
  const { role } = useAuth();
  const { popup } = useData();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (role !== "student" || !popup.enabled) return;
    try {
      const dismissed = sessionStorage.getItem(POPUP_DISMISSED_KEY);
      if (!dismissed) setShow(true);
    } catch (_) {}
  }, [role, popup.enabled]);

  function dismiss() {
    setShow(false);
    try { sessionStorage.setItem(POPUP_DISMISSED_KEY, "1"); } catch (_) {}
  }

  if (!show || !popup.title) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{popup.title}</h2>
        <p className="mt-3 whitespace-pre-wrap text-sm text-zinc-600 dark:text-zinc-400">{popup.body}</p>
        <button type="button" onClick={dismiss} className="mt-4 w-full rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700">OK</button>
      </div>
    </div>
  );
}
