"use client";

import hemophilia from "@/data/content/hemophilia.json";
import { pick } from "@/lib/i18n";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Reveal from "../content/Reveal";
import Faqs from "../content/Faqs";

export default function HemophiliaView() {
  const { lang, dir } = useLang();
  const t = useT();

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading eyebrow={t("nav_hemophilia")} title={pick(hemophilia.whatIs.title, lang)} />
        <div className="mx-auto max-w-3xl space-y-4 text-muted leading-relaxed">
          {hemophilia.whatIs.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p>{pick(p, lang)}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section muted id="types">
        <SectionHeading title={pick(hemophilia.types.title, lang)} />
        <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
          {hemophilia.types.items.map((item, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <Card className="h-full">
                <h3 className="text-xl font-semibold text-crimson">{pick(item.name, lang)}</h3>
                <p className="mt-2 text-sm text-muted">{pick(item.desc, lang)}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="symptoms">
        <SectionHeading title={pick(hemophilia.symptoms.title, lang)} />
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          {hemophilia.symptoms.items.map((s, i) => (
            <span
              key={i}
              className="rounded-full border border-app bg-surface px-4 py-2 text-sm text-body"
            >
              {pick(s, lang)}
            </span>
          ))}
        </div>
      </Section>

      <Section muted id="faqs">
        <SectionHeading eyebrow="FAQs" title="Frequently Asked Questions" />
        <Faqs />
      </Section>
    </div>
  );
}
