"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { dirFor, type Lang } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: "rtl" | "ltr";
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "hpws-lang";

export const langInitScript = `
(function () {
  try {
    var l = localStorage.getItem('${STORAGE_KEY}') || 'en';
    document.documentElement.setAttribute('data-lang', l);
    document.documentElement.setAttribute('dir', l === 'ur' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', l === 'en' ? 'en' : 'ur');
  } catch (e) {}
})();
`;

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = document.documentElement.getAttribute("data-lang") as Lang | null;
    if (stored === "en" || stored === "ur" || stored === "roman") {
      setLangState(stored);
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    const root = document.documentElement;
    root.setAttribute("data-lang", next);
    root.setAttribute("dir", dirFor(next));
    root.setAttribute("lang", next === "en" ? "en" : "ur");
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, dir: dirFor(lang) }),
    [lang, setLang]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within a LanguageProvider");
  return ctx;
}
