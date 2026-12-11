"use client";

import { pick } from "@/lib/i18n";
import { ui, type UIKey } from "@/data/ui";
import { useLang } from "./LanguageProvider";

/** Convenience hook: `const t = useT(); t("nav_home")`. */
export function useT() {
  const { lang } = useLang();
  return (key: UIKey) => pick(ui[key], lang);
}
