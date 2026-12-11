"use client";

import { BadgeCheck, ShieldPlus, Stethoscope } from "lucide-react";
import safety from "@/data/content/safety.json";
import { pick } from "@/lib/i18n";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Reveal from "../content/Reveal";

const icons = [BadgeCheck, ShieldPlus, Stethoscope];

export default function EducationView() {
  const { lang, dir } = useLang();
  const t = useT();

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading eyebrow={t("nav_education")} title={t("nav_education")} description={pick(safety.intro, lang)} />
        <div className="grid gap-5 sm:grid-cols-3">
          {safety.highlights.map((h, i) => {
            const Ic = icons[i % icons.length];
            return (
              <Reveal key={i} delay={i * 0.05}>
                <Card className="h-full">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral text-crimson-700">
                    <Ic className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-body">{pick(h.title, lang)}</h3>
                  <p className="mt-2 text-sm text-muted">{pick(h.desc, lang)}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section muted>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-xl font-bold text-body">{pick(safety.tipsTitle, lang)}</h2>
          <ul className="mt-4 space-y-2">
            {safety.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 rounded-lg border border-app bg-surface px-3 py-2.5 text-sm text-body">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                {pick(tip, lang)}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </div>
  );
}
