"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import storiesData from "@/data/content/stories.json";
import { pick } from "@/lib/i18n";
import { toEmbedUrl } from "@/lib/video";
import type { Story } from "@/lib/types";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section from "../ui/Section";
import Container from "../ui/Container";

export default function StoryDetailView({ slug }: { slug: string }) {
  const { lang, dir } = useLang();
  const t = useT();
  const story = (storiesData as Story[]).find((s) => s.slug === slug);

  if (!story) {
    return (
      <Section>
        <Container className="max-w-3xl text-center">
          <p className="text-muted">Story not found.</p>
          <Link href="/stories" className="mt-4 inline-block font-semibold text-crimson">
            {t("nav_stories")}
          </Link>
        </Container>
      </Section>
    );
  }

  const embed = toEmbedUrl(story.videoUrl);

  return (
    <Section>
      <Container className="max-w-3xl" dir={dir}>
        <Link
          href="/stories"
          className="inline-flex items-center gap-1 text-sm font-semibold text-crimson hover:gap-2 transition-all"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /> {t("nav_stories")}
        </Link>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-body sm:text-4xl">
          {pick(story.title, lang)}
        </h1>
        <p className="mt-2 text-sm text-muted">{story.name}</p>

        <div className="mt-6 overflow-hidden rounded-[var(--radius-card)] bg-surface-2">
          {embed ? (
            <div className="aspect-video w-full">
              <iframe
                src={embed}
                title={pick(story.title, lang)}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={story.photo}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                unoptimized={true}
              />
            </div>
          )}
        </div>

        <div className="mt-8 space-y-4 leading-relaxed text-body">
          {story.story.map((p, i) => (
            <p key={i}>{pick(p, lang)}</p>
          ))}
        </div>
      </Container>
    </Section>
  );
}
