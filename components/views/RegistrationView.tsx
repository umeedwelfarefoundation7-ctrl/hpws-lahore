"use client";

import { useState } from "react";
import { CheckCircle2, FileText, Phone } from "lucide-react";
import registration from "@/data/content/registration.json";
import { site } from "@/data/site";
import { pick, type Localized } from "@/lib/i18n";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Reveal from "../content/Reveal";

// WhatsApp number for appointment requests (0311 1333031 in international format)
const WHATSAPP_NUMBER = "923111333031";

const L = {
  formTitle: {
    en: "Appointment Request",
    ur: "اپائنٹمنٹ کی درخواست",
    roman: "Appointment Request",
  } as Localized,
  name: {
    en: "Patient Name",
    ur: "مریض کا نام",
    roman: "Patient ka naam",
  } as Localized,
  age: { en: "Age", ur: "عمر", roman: "Umar" } as Localized,
  type: {
    en: "Hemophilia Type",
    ur: "ہیموفیلیا کی قسم",
    roman: "Hemophilia type",
  } as Localized,
  phone: {
    en: "Contact Number",
    ur: "رابطہ نمبر",
    roman: "Contact number",
  } as Localized,
  date: {
    en: "Preferred Date",
    ur: "ترجیحی تاریخ",
    roman: "Preferred date",
  } as Localized,
  history: {
    en: "Medical History / Notes",
    ur: "طبی تاریخ / اضافی معلومات",
    roman: "Medical history / notes",
  } as Localized,
  notDiagnosed: {
    en: "Not diagnosed yet",
    ur: "ابھی تشخیص نہیں ہوئی",
    roman: "Abhi diagnose nahi hua",
  } as Localized,
  submit: {
    en: "Submit request",
    ur: "درخواست جمع کریں",
    roman: "Request submit karein",
  } as Localized,
  demo: {
    en: "This is a demonstration form. It does not submit patient information to a clinic. A secure backend and privacy protection are required before collecting real medical records — for now, please call the helpline to book.",
    ur: "یہ نمونہ فارم ہے۔ یہ مریض کی معلومات کہیں نہیں بھیجتا۔ اصل میڈیکل ریکارڈ جمع کرنے سے پہلے محفوظ بیک اینڈ ضروری ہے — فی الحال اپائنٹمنٹ کے لیے ہیلپ لائن پر کال کریں۔",
    roman:
      "Ye demonstration form hai. Ye patient ki information kahin nahi bhejta. Asal medical record collect karne se pehle secure backend zaroori hai — filhal appointment ke liye helpline par call karein.",
  } as Localized,
  thanks: {
    en: "Request noted (demo). Please call the helpline to confirm your appointment.",
    ur: "درخواست نوٹ کر لی گئی (ڈیمو)۔ اپائنٹمنٹ کی تصدیق کے لیے ہیلپ لائن پر کال کریں۔",
    roman:
      "Request note kar li gayi (demo). Appointment confirm karne ke liye helpline par call karein.",
  } as Localized,
};

export default function RegistrationView() {
  const { lang, dir } = useLang();
  const t = useT();
  const [sent, setSent] = useState(false);

  const inputCls =
    "mt-1.5 w-full rounded-lg border border-app bg-surface px-3 py-2 text-sm text-body outline-none focus:ring-2 focus:ring-crimson/30";

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading
          eyebrow={t("nav_registration")}
          title={t("nav_registration")}
          description={pick(registration.intro, lang)}
        />
        <ol className="mx-auto max-w-3xl space-y-3">
          {registration.steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <li className="flex items-start gap-4 rounded-xl border border-app bg-surface p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-crimson text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-body">
                    {pick(s.title, lang)}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {pick(s.desc, lang)}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section muted>
        <div className="mx-auto max-w-3xl">
          <div className="mb-5 flex items-center gap-2">
            <FileText className="h-6 w-6 text-crimson" aria-hidden="true" />
            <h2 className="text-xl font-bold text-body">
              {pick(registration.documentsTitle, lang)}
            </h2>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {registration.documents.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-2 rounded-lg bg-surface px-3 py-2 text-sm text-body"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                  aria-hidden="true"
                />
                {pick(d, lang)}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-xl">
          <Card>
            <h2 className="text-xl font-bold text-body">
              {pick(L.formTitle, lang)}
            </h2>
            {sent ? (
              <div className="mt-6 text-center">
                <CheckCircle2
                  className="mx-auto h-12 w-12 text-emerald-600"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm text-muted">
                  {pick(L.thanks, lang)}
                </p>
                <a
                  href={`tel:${site.contact.helplineRaw}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />{" "}
                  {site.contact.helpline}
                </a>
              </div>
            ) : (
              <form
                className="mt-5 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();

                  // Build WhatsApp message from form fields
                  const fd = new FormData(e.currentTarget);
                  const val = (k: string) =>
                    String(fd.get(k) ?? "").trim() || "-";
                  const message = [
                    `*${pick(L.formTitle, lang)}*`,
                    "",
                    `${pick(L.name, lang)}: ${val("name")}`,
                    `${pick(L.age, lang)}: ${val("age")}`,
                    `${pick(L.type, lang)}: ${val("type")}`,
                    `${pick(L.phone, lang)}: ${val("phone")}`,
                    `${pick(L.date, lang)}: ${val("date")}`,
                    `${pick(L.history, lang)}: ${val("history")}`,
                  ].join("\n");

                  window.open(
                    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
                    "_blank",
                    "noopener,noreferrer",
                  );

                  setSent(true);
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium text-body">
                    {pick(L.name, lang)}
                    <input name="name" required className={inputCls} />
                  </label>
                  <label className="text-sm font-medium text-body">
                    {pick(L.age, lang)}
                    <input
                      name="age"
                      type="number"
                      min={0}
                      className={inputCls}
                    />
                  </label>
                  <label className="text-sm font-medium text-body">
                    {pick(L.type, lang)}
                    <select name="type" className={inputCls} defaultValue="">
                      <option value="">—</option>
                      <option>Hemophilia A</option>
                      <option>Hemophilia B</option>
                      <option>{pick(L.notDiagnosed, lang)}</option>
                    </select>
                  </label>
                  <label className="text-sm font-medium text-body">
                    {pick(L.phone, lang)}
                    <input
                      name="phone"
                      type="tel"
                      required
                      className={inputCls}
                    />
                  </label>
                </div>
                <label className="block text-sm font-medium text-body">
                  {pick(L.date, lang)}
                  <input name="date" type="date" className={inputCls} />
                </label>
                <label className="block text-sm font-medium text-body">
                  {pick(L.history, lang)}
                  <textarea name="history" rows={3} className={inputCls} />
                </label>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-crimson px-6 py-2.5 text-sm font-semibold text-white hover:bg-crimson-600"
                >
                  {pick(L.submit, lang)}
                </button>
                <p className="rounded-lg bg-surface-2 px-3 py-2 text-xs text-muted">
                  {pick(L.demo, lang)}
                </p>
              </form>
            )}
          </Card>
        </div>
      </Section>
    </div>
  );
}
