"use client";

import { Languages } from "lucide-react";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { useLang } from "./LanguageProvider";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-app bg-surface p-0.5",
        className
      )}
      role="group"
      aria-label="Select language"
    >
      <Languages className="mx-1.5 h-4 w-4 text-muted" aria-hidden="true" />
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-semibold transition",
            lang === l.code
              ? "bg-crimson text-white"
              : "text-body hover:bg-surface-2"
          )}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
