"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, PlayCircle, ShieldCheck } from "lucide-react";
import storiesData from "@/data/content/stories.json";
import { pick } from "@/lib/i18n";
import type { Story } from "@/lib/types";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Reveal from "../content/Reveal";

export default function StoriesView() {
  const { lang, dir } = useLang();
  const t = useT();
  const stories = (storiesData as Story[]).filter((s) => s.published);

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading
          eyebrow={t("nav_stories")}
          title={t("nav_stories")}
          description="Inspirational stories of patients we support — published only with documented consent."
        />

        {stories.length === 0 ? (
          <p className="text-center text-muted">
            Stories will appear here soon.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link href={`/stories/${s.slug}`}>
                  <Card
                    interactive
                    className="flex h-full flex-col overflow-hidden p-0"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                      <Image
                        src={s.photo}
                        alt=""
                        fill
                        unoptimized={true}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contains"
                      />
                      {s.videoUrl && (
                        <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <PlayCircle
                            className="h-12 w-12 text-white"
                            aria-hidden="true"
                          />
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-semibold text-body">
                        {pick(s.title, lang)}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{s.name}</p>
                      <p className="mt-3 flex-1 text-sm text-muted">
                        {pick(s.shortDescription, lang)}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-crimson">
                        {t("btn_read_story")}{" "}
                        <ArrowRight
                          className="h-4 w-4 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        <p className="mx-auto mt-10 flex max-w-2xl items-start gap-2 rounded-xl border border-app bg-surface-2 px-4 py-3 text-sm text-muted">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
            aria-hidden="true"
          />
          Patient privacy is protected. Nothing is published without explicit,
          documented consent.
        </p>
      </Section>
    </div>
  );
}
