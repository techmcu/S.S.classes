"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type Notice = { id: string; title: string; body: string; date: string; forClass?: string };
export type PopupContent = { title: string; body: string; enabled: boolean };
export type Settings = { coachingName: string; session: string };

const NOTICES_KEY = "ss_classes_notices";
const POPUP_KEY = "ss_classes_popup";
const SETTINGS_KEY = "ss_classes_settings";

const defaultPopup: PopupContent = {
  title: "Exam Timetable",
  body: "Annual Examination 2025-26: 19 Feb – 28 Feb. Check the notice board for detailed date sheet.",
  enabled: true,
};
const defaultSettings: Settings = { coachingName: "S.S. Classes", session: "2025-2026" };

function loadNotices(): Notice[] {
  try {
    const s = localStorage.getItem(NOTICES_KEY);
    return s ? JSON.parse(s) : [];
  } catch { return []; }
}
function loadPopup(): PopupContent {
  try {
    const s = localStorage.getItem(POPUP_KEY);
    return s ? JSON.parse(s) : defaultPopup;
  } catch { return defaultPopup; }
}
function loadSettings(): Settings {
  try {
    const s = localStorage.getItem(SETTINGS_KEY);
    return s ? JSON.parse(s) : defaultSettings;
  } catch { return defaultSettings; }
}

type DataContextType = {
  notices: Notice[];
  popup: PopupContent;
  settings: Settings;
  addNotice: (n: Omit<Notice, "id">) => void;
  updateNotice: (id: string, n: Partial<Notice>) => void;
  deleteNotice: (id: string) => void;
  setPopup: (p: PopupContent) => void;
  setSettings: (s: Settings) => void;
};

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [popup, setPopupState] = useState<PopupContent>(defaultPopup);
  const [settings, setSettingsState] = useState<Settings>(defaultSettings);

  useEffect(() => {
    setNotices(loadNotices());
    setPopupState(loadPopup());
    setSettingsState(loadSettings());
  }, []);

  const addNotice = useCallback((n: Omit<Notice, "id">) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
    const next = [...loadNotices(), { ...n, id }];
    setNotices(next);
    localStorage.setItem(NOTICES_KEY, JSON.stringify(next));
  }, []);

  const updateNotice = useCallback((id: string, upd: Partial<Notice>) => {
    const next = loadNotices().map((n) => (n.id === id ? { ...n, ...upd } : n));
    setNotices(next);
    localStorage.setItem(NOTICES_KEY, JSON.stringify(next));
  }, []);

  const deleteNotice = useCallback((id: string) => {
    const next = loadNotices().filter((n) => n.id !== id);
    setNotices(next);
    localStorage.setItem(NOTICES_KEY, JSON.stringify(next));
  }, []);

  const setPopup = useCallback((p: PopupContent) => {
    setPopupState(p);
    localStorage.setItem(POPUP_KEY, JSON.stringify(p));
  }, []);

  const setSettings = useCallback((s: Settings) => {
    setSettingsState(s);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  }, []);

  return (
    <DataContext.Provider value={{ notices, popup, settings, addNotice, updateNotice, deleteNotice, setPopup, setSettings }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
