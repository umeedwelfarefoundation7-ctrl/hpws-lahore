"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import faqs from "@/data/content/faqs.json";
import { pick, type Lang, type Localized } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { useLang } from "../LanguageProvider";

interface Faq {
  q: Localized;
  a: Localized;
}

const L = {
  search: { en: "Search questions…", ur: "سوالات تلاش کریں…", roman: "Sawalat talash karein…" } as Localized,
  none: {
    en: "No matching questions. Try different words, or ask the chat assistant.",
    ur: "کوئی مماثل سوال نہیں ملا۔ مختلف الفاظ آزمائیں یا چیٹ اسسٹنٹ سے پوچھیں۔",
    roman: "Koi matching sawal nahi mila. Mukhtalif alfaaz azmayein ya chat assistant se poochein.",
  } as Localized,
};

/** Search across all three languages so a term matches regardless of UI language. */
function matches(faq: Faq, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  const haystack = [
    faq.q.en, faq.q.ur, faq.q.roman,
    faq.a.en, faq.a.ur, faq.a.roman,
  ]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export default function Faqs() {
  const { lang, dir } = useLang();
  const items = faqs as Faq[];
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Set<number>>(new Set());

  const filtered = useMemo(
    () => items.map((f, i) => ({ f, i })).filter(({ f }) => matches(f, query)),
    [items, query]
  );

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <div className="mx-auto w-full max-w-3xl" dir={dir}>
      {/* Search */}
      <div className="relative mb-5">
        <Search
          className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={pick(L.search, lang as Lang)}
          aria-label={pick(L.search, lang as Lang)}
          className="w-full rounded-full border border-app bg-surface py-2.5 ps-10 pe-4 text-sm text-body outline-none focus:ring-2 focus:ring-crimson/30"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-app bg-surface-2 px-4 py-6 text-center text-sm text-muted">
          {pick(L.none, lang as Lang)}
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.map(({ f, i }) => {
            const isOpen = open.has(i);
            return (
              <div key={i} className="overflow-hidden rounded-xl border border-app bg-surface">
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 text-start text-sm font-semibold text-body hover:bg-surface-2 sm:text-base"
                >
                  <span className="min-w-0 break-words">{pick(f.q, lang)}</span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-crimson transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-200 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-app px-4 py-4 text-sm leading-relaxed text-muted">
                      {pick(f.a, lang)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
