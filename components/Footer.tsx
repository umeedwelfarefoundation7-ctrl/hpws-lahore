"use client";

import Link from "next/link";
import { Clock, Facebook, Heart, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { useT } from "./useT";
import Container from "./ui/Container";
import Image from "next/image";

export default function Footer() {
  const t = useT();
  const year = new Date().getFullYear();

  const quickLinks = [
    { href: "/about", key: "nav_about" as const },
    { href: "/hemophilia", key: "nav_hemophilia" as const },
    { href: "/stories", key: "nav_stories" as const },
    { href: "/partners", key: "nav_partners" as const },
  ];
  const supportLinks = [
    { href: "/emergency", key: "nav_emergency" as const },
    { href: "/registration", key: "nav_registration" as const },
    { href: "/physiotherapy", key: "nav_physiotherapy" as const },
    { href: "/education", key: "nav_education" as const },
  ];

  return (
    <footer className="border-t border-app bg-surface-2">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand — prominently names the organisation (branding requirement) */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center rounded-lg p-1.5 font-bold text-body dark:bg-white">
              <Image
                width={150}
                height={150}
                src="/logo.png"
                alt="logo"
                unoptimized={true}
              />
            </div>
            <p className="mt-3 text-sm font-semibold text-body">
              {site.orgFullName}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>
            {site.social.facebook && (
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-app bg-surface text-muted transition hover:text-crimson"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-body">
              {t("footer_quick_links")}
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted hover:text-crimson"
                  >
                    {t(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-body">
              {t("footer_support")}
            </h3>
            <ul className="mt-4 space-y-2">
              {supportLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted hover:text-crimson"
                  >
                    {t(l.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/donations"
                  className="text-sm text-muted hover:text-crimson"
                >
                  {t("footer_donations")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-body">
              {t("footer_contact")}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{site.contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${site.contact.helplineRaw}`}
                  className="hover:text-crimson"
                >
                  {t("footer_helpline")}: {site.contact.helpline}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{site.contact.hours}</span>
              </li>
              {site.contact.email && !site.contact.email.startsWith("[") && (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{site.contact.email}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-app pt-6 sm:flex-row">
          <p className="text-center text-sm text-muted sm:text-start">
            © {year} {site.orgShortName} — {site.orgFullName}.{" "}
            {t("footer_rights")}
          </p>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/privacy" className="text-muted hover:text-crimson">
              {t("footer_privacy")}
            </Link>
            <Link href="/terms" className="text-muted hover:text-crimson">
              {t("footer_terms")}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
