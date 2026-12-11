"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import partnersData from "@/data/content/partners.json";
import { pick } from "@/lib/i18n";
import type { Partner } from "@/lib/types";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section from "../ui/Section";
import Container from "../ui/Container";
import Card from "../ui/Card";

/** Remote images (https://...) skip Next's optimizer so no remotePatterns config is needed. */
const isRemote = (src: string) => /^https?:\/\//i.test(src);

export default function PartnerDetailView({ slug }: { slug: string }) {
  const { lang, dir } = useLang();
  const t = useT();
  const partner = (partnersData as Partner[]).find((p) => p.slug === slug);

  if (!partner) {
    return (
      <Section>
        <Container className="max-w-3xl text-center">
          <p className="text-muted">Partner not found.</p>
          <Link
            href="/partners"
            className="mt-4 inline-block font-semibold text-crimson"
          >
            {t("nav_partners")}
          </Link>
        </Container>
      </Section>
    );
  }

  const initials = partner.name
    .split(/[\s()]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();



  return (
    <Section>
      <Container className="max-w-3xl" dir={dir}>
        <Link
          href="/partners"
          className="inline-flex items-center gap-1 text-sm font-semibold text-crimson hover:gap-2 transition-all"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />{" "}
          {t("nav_partners")}
        </Link>

        <div className="mt-6 flex items-center gap-4">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-app bg-coral text-lg font-bold text-crimson-700">
            {partner.logo ? (
              <Image
                src={partner.logo}
                alt={partner.name}
                
                fill
                sizes="64px"
                className="object-contain p-1.5"
                 unoptimized={true}
              />
            ) : (
              <span aria-hidden="true">{initials}</span>
            )}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-body sm:text-4xl">
            {partner.name}
          </h1>
        </div>

        <p className="mt-2 text-crimson">{pick(partner.tagline, lang)}</p>
        <p className="mt-5 leading-relaxed text-muted">
          {pick(partner.description, lang)}
        </p>

        {/* Project photo with this partner (only shown when `photo` is set in partners.json) */}
        {partner.photo && (
          <figure className="mt-8 overflow-hidden rounded-[var(--radius-card)] border border-app bg-surface">
            <div className="relative aspect-[16/9] w-full bg-coral">
              <Image
                src={partner.photo}
                alt={partner.name}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
                unoptimized={isRemote(partner.photo)}
              />
            </div>
        
          </figure>
        )}

        <ul className="mt-6 space-y-2">
          {partner.points.map((pt, i) => (
            <li
              key={i}
              className="flex items-start gap-2 rounded-lg border border-app bg-surface px-3 py-2.5 text-sm text-body"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                aria-hidden="true"
              />
              {pick(pt, lang)}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {partner.website && (
            <a
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white hover:bg-crimson-600"
            >
              Visit website{" "}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {partner.links && partner.links.length > 0 && (
          <Card className="mt-6">
            <p className="text-sm font-semibold text-body">References</p>
            <ul className="mt-3 space-y-2">
              {partner.links.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-crimson hover:underline"
                  >
                    {l.label}{" "}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </Container>
    </Section>
  );
}
