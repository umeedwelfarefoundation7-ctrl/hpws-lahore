"use client";

import { Quote, UserRound } from "lucide-react";
import { site } from "@/data/site";
import { pick } from "@/lib/i18n";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Container from "../ui/Container";
import Card from "../ui/Card";

export default function DirectorView() {
  const { lang, dir } = useLang();
  const t = useT();
  const d = site.leadership;

  return (
    <Section>
      <Container className="max-w-3xl" dir={dir}>
        <SectionHeading eyebrow="HPWS" title={t("nav_director")} align="left" />

        <Card className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-coral text-crimson-700">
            {d.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={d.photo} alt={d.name} className="h-full w-full object-cover" />
            ) : (
              <UserRound className="h-8 w-8" aria-hidden="true" />
            )}
          </div>
          <div>
            <p className="text-lg font-semibold text-body">{d.name}</p>
            <p className="text-sm text-crimson">{d.role}</p>
          </div>
        </Card>

        <div className="relative mt-6 rounded-[var(--radius-card)] border border-app bg-surface p-6">
          <Quote className="absolute -top-3 start-6 h-8 w-8 text-coral" aria-hidden="true" />
          <p className="whitespace-pre-wrap leading-relaxed text-body">{pick(d.message, lang)}</p>
        </div>

        <p className="mt-4 text-xs text-muted">
          This message is an editable placeholder managed by the organisation (in <code>data/site.ts</code>).
        </p>
      </Container>
    </Section>
  );
}
