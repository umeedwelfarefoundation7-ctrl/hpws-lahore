"use client";

import Link from "next/link";
import { ArrowRight, Handshake } from "lucide-react";
import partnersData from "@/data/content/partners.json";
import { pick } from "@/lib/i18n";
import type { Partner } from "@/lib/types";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Reveal from "../content/Reveal";

export default function PartnersView() {
  const { lang, dir } = useLang();
  const t = useT();
  const partners = partnersData as Partner[];

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading
          eyebrow={t("nav_partners")}
          title={t("nav_partners")}
          description="We work with partners who provide financial support, screened blood, treatment centres, training and outreach for the hemophilia community."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {partners.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link href={`/partners/${p.slug}`}>
                <Card interactive className="flex h-full flex-col">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral text-crimson-700">
                    <Handshake className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-body">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-crimson">{pick(p.tagline, lang)}</p>
                  <p className="mt-3 flex-1 text-sm text-muted">{pick(p.description, lang)}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-crimson">
                    {t("btn_learn_more")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}
