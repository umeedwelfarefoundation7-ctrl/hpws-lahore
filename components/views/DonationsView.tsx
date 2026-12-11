"use client";

import { HandHeart, Landmark, ShieldCheck } from "lucide-react";
import { site } from "@/data/site";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import CopyField from "../ui/CopyField";
import DonateButton from "../DonateButton";

export default function DonationsView() {
  const { dir } = useLang();
  const t = useT();
  const { general, zakat } = site.donations;

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading
          eyebrow={t("nav_donations")}
          title={t("nav_donations")}
          description="Support our work through a general donation or Zakat. Zakat is kept entirely separate from general donations."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* General — verified BankIslami */}
          <Card id="general" className="flex flex-col scroll-mt-24">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral text-crimson-700">
              <HandHeart className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-body">{t("btn_general_donation")}</h2>
            <p className="mt-2 text-sm text-muted">
              General donations support our awareness, registration, consultation and physiotherapy services.
            </p>

            <div className="mt-5 space-y-2">
              <CopyField label="Account title" value={general.accountTitle} />
              <CopyField label="Bank" value={general.bankName} />
              <CopyField label="Account #" value={general.accountNumber} />
              <CopyField label="IBAN" value={general.iban} />
            </div>

            <p className="mt-4 text-xs text-muted">{general.instructions}</p>
            <div className="mt-5">
              <DonateButton type="general" label={t("btn_donate_now")} className="w-full" />
            </div>
          </Card>

          {/* Zakat — placeholder until confirmed */}
          <Card id="zakat" className="flex flex-col scroll-mt-24">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral text-crimson-700">
              <Landmark className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-body">{t("btn_give_zakat")}</h2>
            <p className="mt-2 text-sm text-muted">{zakat.eligibilityNote}</p>

            <div className="mt-5 space-y-2">
              <CopyField label="Zakat account title" value={zakat.accountTitle} />
              <CopyField label="Bank" value={zakat.bankName} />
              <CopyField label="Zakat IBAN" value={zakat.iban} />
            </div>

            <p className="mt-4 rounded-lg bg-surface-2 px-3 py-2 text-xs text-muted">{zakat.utilisationNote}</p>
            <div className="mt-5">
              <DonateButton type="zakat" label={t("btn_give_zakat")} className="w-full" withIcon={false} />
            </div>
          </Card>
        </div>
      </Section>

      <Section muted>
        <Card className="flex items-start gap-4">
          <ShieldCheck className="h-8 w-8 shrink-0 text-crimson" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold text-body">Transparency</h2>
            <p className="mt-2 text-sm text-muted">
              Verified BankIslami details are shown for general donations. The Zakat account is kept separate and will be
              published here once confirmed. We never publish invented account details.
            </p>
          </div>
        </Card>
      </Section>
    </div>
  );
}
