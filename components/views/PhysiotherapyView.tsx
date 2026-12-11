"use client";

import { Activity, CheckCircle2, ShieldCheck, Stethoscope } from "lucide-react";
import physio from "@/data/content/physiotherapy.json";
import { site } from "@/data/site";
import { pick, type Localized } from "@/lib/i18n";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Reveal from "../content/Reveal";
import Image from "next/image";

// Two instruction photos shown side by side.
// Put the image files in /public/images/physiotherapy/ (or change the paths below).
const INSTRUCTION_PHOTOS: { src: string; caption: Localized }[] = [
  {
    src: "/p1.JPG",
    caption: { en: "Instruction 1", ur: "ہدایت 1", roman: "Hidayat 1" },
  },
  {
    src: "/p2.JPG",
    caption: { en: "Instruction 2", ur: "ہدایت 2", roman: "Hidayat 2" },
  },
];

export default function PhysiotherapyView() {
  const { lang, dir } = useLang();
  const t = useT();
  const doc = site.physiotherapyDoctor;

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading
          eyebrow={t("nav_physiotherapy")}
          title={t("nav_physiotherapy")}
          description={pick(physio.intro, lang)}
        />

        {/* Doctor + video (video only shows when an embed URL is set) */}
        <div
          className={`grid items-start gap-6 ${doc.iframeUrl ? "lg:grid-cols-2" : ""}`}
        >
          <Reveal>
            <Card className="flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-coral text-crimson-700">
                {doc.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <Image
                     unoptimized={true}
                    width={300}
                    height={300}
                    src={doc.photo}
                    alt={doc.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Stethoscope className="h-9 w-9" aria-hidden="true" />
                )}
              </div>
              <div>
                <p className="text-lg font-semibold text-body">{doc.name}</p>
                <p className="text-sm text-crimson">{doc.role}</p>
              </div>
            </Card>
          </Reveal>

          {doc.iframeUrl && (
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-[var(--radius-card)] border border-app bg-surface">
                <div className="aspect-video w-full">
                  <iframe
                    src={doc.iframeUrl}
                    title={`${doc.name} — physiotherapy`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {/* Instruction photos — side by side */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          {INSTRUCTION_PHOTOS.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <Image
                src={p.src}
                alt={pick(p.caption, lang)}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
                unoptimized={true}
                width={300}
                height={300}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section muted>
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-crimson" aria-hidden="true" />
            <h2 className="text-xl font-bold text-body">
              {pick(physio.why.title, lang)}
            </h2>
          </div>
          <p className="mt-3 leading-relaxed text-muted">
            {pick(physio.why.body, lang)}
          </p>

          <h3 className="mt-8 text-lg font-semibold text-body">
            {pick(physio.benefitsTitle, lang)}
          </h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {physio.benefits.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-2 rounded-lg bg-surface px-3 py-2 text-sm text-body"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                  aria-hidden="true"
                />
                {pick(b, lang)}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-crimson" aria-hidden="true" />
            <h2 className="text-xl font-bold text-body">
              {pick(physio.protectTitle, lang)}
            </h2>
          </div>
          <ul className="mt-4 space-y-2">
            {physio.protect.map((p, i) => (
              <li
                key={i}
                className="flex items-start gap-2 rounded-lg border border-app bg-surface px-3 py-2.5 text-sm text-body"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                {pick(p, lang)}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            {pick(physio.note, lang)}
          </p>
        </div>
      </Section>
    </div>
  );
}
