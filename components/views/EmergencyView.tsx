"use client";

import { AlertTriangle, Phone, ShieldAlert } from "lucide-react";
import emergency from "@/data/content/emergency.json";
import { site } from "@/data/site";
import { pick } from "@/lib/i18n";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Reveal from "../content/Reveal";

export default function EmergencyView() {
  const { lang, dir } = useLang();
  const t = useT();

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading
          eyebrow={t("nav_emergency")}
          title={t("nav_emergency")}
        />

        {/* Helpline band first — most important in an emergency */}
        <Card className="mb-8 flex flex-col items-center justify-between gap-4 border-transparent bg-crimson-700 dark:text-white sm:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 ">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg dark:text-white font-bold">
                {site.contact.helpline}
              </p>
              <p className="text-sm dark:text-white/85">{site.contact.hours}</p>
            </div>
          </div>
          <a
            href={`tel:${site.contact.helplineRaw}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-crimson-700 transition-colors hover:bg-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-crimson-700"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t("btn_call_helpline")}
          </a>
        </Card>

        <p className="mx-auto max-w-3xl text-center text-muted">
          {pick(emergency.intro, lang)}
        </p>

        <ol className="mx-auto mt-8 max-w-3xl space-y-3">
          {emergency.steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <li className="flex items-start gap-4 rounded-xl border border-app bg-surface p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-crimson text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-sm text-body">{pick(s, lang)}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section muted>
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            <h2 className="text-xl font-bold">
              {pick(emergency.warningTitle, lang)}
            </h2>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {emergency.warningSigns.map((s, i) => (
              <li
                key={i}
                className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-500/50 dark:bg-red-950/40 dark:text-red-200"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                {pick(s, lang)}
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-4 text-sm leading-relaxed text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            <strong>⚠️ </strong>
            {pick(emergency.medicationWarning, lang)}
          </div>
        </div>
      </Section>
    </div>
  );
}
