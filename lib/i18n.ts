export type Lang = "en" | "ur" | "roman";

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "ur", label: "اردو", short: "اردو" },
  { code: "roman", label: "Roman Urdu", short: "RU" },
];

/** A string available in all three languages. */
export interface Localized {
  en: string;
  ur: string;
  roman: string;
}

/** Pick the string for the active language, falling back to English. */
export function pick(value: Localized | undefined, lang: Lang): string {
  if (!value) return "";
  return value[lang] || value.en || "";
}

/** Urdu is right-to-left; English and Roman Urdu are left-to-right. */
export function dirFor(lang: Lang): "rtl" | "ltr" {
  return lang === "ur" ? "rtl" : "ltr";
}
