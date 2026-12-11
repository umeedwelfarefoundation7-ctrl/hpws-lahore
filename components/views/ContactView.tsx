"use client";

import { Clock, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import ContactForm from "../ContactForm";

export default function ContactView() {
  const { dir } = useLang();
  const t = useT();

  const details = [
    { icon: MapPin, label: t("footer_contact"), value: site.contact.address },
    { icon: Phone, label: t("footer_helpline"), value: site.contact.helpline, href: `tel:${site.contact.helplineRaw}` },
    { icon: Clock, label: t("footer_hours"), value: site.contact.hours },
  ];

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading
          eyebrow={t("nav_contact")}
          title={t("nav_contact")}
          description="Reach out with questions about our services, registration, events or how to support our work."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {details.map(({ icon: DIcon, label, value, href }) => (
              <Card key={label} className="flex items-start gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-coral text-crimson-700">
                  <DIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="mt-1 block text-body hover:text-crimson">{value}</a>
                  ) : (
                    <p className="mt-1 text-body">{value}</p>
                  )}
                </div>
              </Card>
            ))}

            {site.social.facebook && (
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-app bg-surface px-4 py-2 text-sm font-medium text-body hover:text-crimson"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" /> facebook.com/hpws.org.pk
              </a>
            )}

            {site.contact.mapEmbedUrl && (
              <div className="overflow-hidden rounded-[var(--radius-card)] border border-app">
                <iframe
                  src={site.contact.mapEmbedUrl}
                  title="Location map"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          <ContactForm />
        </div>
      </Section>
    </div>
  );
}
