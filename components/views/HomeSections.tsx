"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ClipboardList,
  HandHeart,
  Phone,
} from "lucide-react";
import hemophilia from "@/data/content/hemophilia.json";
import partners from "@/data/content/partners.json";
import { site } from "@/data/site";
import { pick } from "@/lib/i18n";
import type { Partner } from "@/lib/types";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Reveal from "../content/Reveal";
import DonateButton from "../DonateButton";

const services = [
  { href: "/emergency", key: "nav_emergency" as const, icon: AlertTriangle },
  {
    href: "/registration",
    key: "nav_registration" as const,
    icon: ClipboardList,
  },
  { href: "/physiotherapy", key: "nav_physiotherapy" as const, icon: Activity },
  { href: "/education", key: "nav_education" as const, icon: BookOpen },
];

export default function HomeSections() {
  const { lang, dir } = useLang();
  const t = useT();
  const partnerList = partners as Partner[];

  return (
    <div dir={dir}>
      {/* Services */}
      <Section>
        <SectionHeading
          eyebrow="Access for All with HPWS"
          title={t("nav_services")}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.href} delay={i * 0.05}>
              <Link href={s.href}>
                <Card interactive className="h-full">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral text-crimson-700">
                    <s.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-body">
                    {t(s.key)}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-crimson">
                    {t("btn_learn_more")}{" "}
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* What is hemophilia teaser */}
      <Section muted>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold text-body sm:text-3xl">
              {pick(hemophilia.whatIs.title, lang)}
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {pick(hemophilia.whatIs.paragraphs[0], lang)}
            </p>
            <Button href="/hemophilia" variant="secondary" className="mt-6">
              {t("btn_read_more")}{" "}
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/kids.jpg"
                alt="Healthcare support and awareness"
                fill
                unoptimized={true}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Helpline band */}
      <Section>
        <Card className="flex flex-col items-center justify-between gap-4 bg-crimson dark:text-white sm:flex-row">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl dark:bg-white/15">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-bold">
                {t("footer_helpline")}: {site.contact.helpline}
              </p>
              <p className="text-sm dark:text-white/85">{site.contact.hours}</p>
            </div>
          </div>
          <a
            href={`tel:${site.contact.helplineRaw}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-crimson"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />{" "}
            {t("btn_call_helpline")}
          </a>
        </Card>
      </Section>

      {/* Partners */}
      <Section muted>
        <SectionHeading eyebrow={t("nav_partners")} title={t("nav_partners")} />
        <div className="grid gap-5 sm:grid-cols-3">
          {partnerList.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link href={`/partners/${p.slug}`}>
                <Card interactive className="h-full">
                  <h3 className="text-lg font-semibold text-body">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-crimson">
                    {pick(p.tagline, lang)}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm text-muted">
                    {pick(p.description, lang)}
                  </p>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Donation CTA */}
      <Section>
        <Card className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-coral text-crimson-700">
            <HandHeart className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-bold text-body">{t("nav_donations")}</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            {site.donations.general.instructions}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <DonateButton type="general" label={t("btn_general_donation")} />
            <DonateButton
              type="zakat"
              label={t("btn_give_zakat")}
              variant="outline"
              withIcon={false}
            />
          </div>
        </Card>
      </Section>
    </div>
  );
}
