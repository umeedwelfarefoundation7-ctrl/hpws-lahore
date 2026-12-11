"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Eye,
  HeartHandshake,
  ImageIcon,
  Quote,
  Target,
  User,
} from "lucide-react";
import { site } from "@/data/site";
import { pick, type Localized } from "@/lib/i18n";
import { useLang } from "../LanguageProvider";
import { useT } from "../useT";
import Section, { SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import Reveal from "../content/Reveal";

/**
 * To add your picture: put the file in /public/images/ (for example /public/images/about.jpg)
 * and set `image.src` below to "/images/about.jpg".
 * While `src` is empty, a neutral placeholder is shown instead.
 */
const content = {
  image: {
    src: "/18.jpg", // e.g. "/images/about.jpg"
    alt: {
      en: "HPWS team supporting hemophilia patients and their families",
      ur: "ہیموفیلیا کے مریضوں اور ان کے خاندانوں کی مدد کرتی ہوئی HPWS کی ٹیم",
      roman:
        "Hemophilia ke mareezon aur un ke khandanon ki madad karti hui HPWS ki team",
    } as Localized,
  },
  intro: {
    en: "Hemophilia Patients Welfare Society (HPWS) supports hemophilia patients and their families in Lahore through awareness, registration, emergency guidance, consultation and physiotherapy.",
    ur: "ہیموفیلیا پیشنٹس ویلفیئر سوسائٹی (HPWS) لاہور میں ہیموفیلیا کے مریضوں اور ان کے خاندانوں کی آگاہی، رجسٹریشن، ایمرجنسی رہنمائی، مشاورت اور فزیوتھراپی کے ذریعے مدد کرتی ہے۔",
    roman:
      "Hemophilia Patients Welfare Society (HPWS) Lahore mein hemophilia ke mareezon aur un ke khandanon ki awareness, registration, emergency rehnumai, consultation aur physiotherapy ke zariye madad karti hai.",
  } as Localized,
  values: [
    {
      icon: Target,
      title: {
        en: "Our Mission",
        ur: "ہمارا مشن",
        roman: "Hamara Mission",
      } as Localized,
      body: {
        en: "To support people living with hemophilia through awareness, guidance, consultation and physiotherapy — delivered with compassion and based on available resources.",
        ur: "ہیموفیلیا کے مریضوں کی آگاہی، رہنمائی، مشاورت اور فزیوتھراپی کے ذریعے ہمدردی اور دستیاب وسائل کے مطابق مدد کرنا۔",
        roman:
          "Hemophilia ke mareezon ki awareness, rehnumai, consultation aur physiotherapy ke zariye hamdardi aur dastyaab wasail ke mutabiq madad karna.",
      } as Localized,
    },
    {
      icon: Eye,
      title: {
        en: "Our Vision",
        ur: "ہمارا وژن",
        roman: "Hamara Vision",
      } as Localized,
      body: {
        en: "A community where people with hemophilia live with dignity, access the support they need, and reach their full potential.",
        ur: "ایک ایسا معاشرہ جہاں ہیموفیلیا کے مریض عزت سے زندگی گزاریں، ضروری مدد حاصل کریں اور اپنی صلاحیتوں کو پہچانیں۔",
        roman:
          "Aik aisa muashra jahan hemophilia ke mareez izzat se zindagi guzarein, zaroori madad hasil karein aur apni salahiyaton ko pehchanein.",
      } as Localized,
    },
    {
      icon: HeartHandshake,
      title: {
        en: "Our Commitment",
        ur: "ہمارا عزم",
        roman: "Hamara Azm",
      } as Localized,
      body: {
        en: "We are transparent about what we can provide, we protect patient privacy, and we put patient wellbeing first.",
        ur: "ہم جو فراہم کر سکتے ہیں اس میں شفاف ہیں، مریضوں کی پرائیویسی کا تحفظ کرتے ہیں اور مریض کی فلاح کو مقدم رکھتے ہیں۔",
        roman:
          "Hum jo faraham kar sakte hain us mein shaffaf hain, patients ki privacy ka tahaffuz karte hain aur patient ki falah ko muqaddam rakhte hain.",
      } as Localized,
    },
  ],
  goal: {
    title: {
      en: "Helping people with hemophilia live a normal life, without disability",
      ur: "ہیموفیلیا کے مریضوں کو معذوری کے بغیر عام زندگی گزارنے میں مدد",
      roman:
        "Hemophilia ke mareezon ko maazoori ke baghair aam zindagi guzarne mein madad",
    } as Localized,
    body: {
      en: "We are working so that every person with hemophilia can go to school, work and take part in family and community life like anyone else. With early guidance, proper consultation and regular physiotherapy, the joint damage that repeated bleeding can cause may be reduced.",
      ur: "ہم اس مقصد کے لیے کام کر رہے ہیں کہ ہیموفیلیا کا ہر مریض دوسروں کی طرح اسکول جا سکے، کام کر سکے اور خاندان اور معاشرے کی زندگی میں حصہ لے سکے۔ بروقت رہنمائی، درست مشاورت اور باقاعدہ فزیوتھراپی سے بار بار خون بہنے کے باعث جوڑوں کو پہنچنے والا نقصان کم ہو سکتا ہے۔",
      roman:
        "Hum is maqsad ke liye kaam kar rahe hain ke hemophilia ka har mareez doosron ki tarah school ja sake, kaam kar sake aur khandan aur muashre ki zindagi mein hissa le sake. Waqt par rehnumai, durust mushawarat aur baqaida physiotherapy se baar baar khoon behne ke bais jodon ko pohanchne wala nuqsan kam ho sakta hai.",
    } as Localized,
    points: [
      {
        en: "Awareness so families recognise bleeds early and know what to do",
        ur: "آگاہی تاکہ خاندان خون بہنے کو جلد پہچانیں اور جانیں کہ کیا کرنا ہے",
        roman:
          "Awareness taake khandan khoon behne ko jald pehchanein aur jaanein ke kya karna hai",
      } as Localized,
      {
        en: "Consultation and emergency guidance when it is needed most",
        ur: "جب سب سے زیادہ ضرورت ہو تب مشاورت اور ایمرجنسی رہنمائی",
        roman:
          "Jab sab se ziyada zaroorat ho tab mushawarat aur emergency rehnumai",
      } as Localized,
      {
        en: "Physiotherapy to protect joints and keep patients mobile and independent",
        ur: "جوڑوں کے تحفظ اور مریضوں کو متحرک اور خودمختار رکھنے کے لیے فزیوتھراپی",
        roman:
          "Jodon ke tahaffuz aur mareezon ko mutaharrik aur khudmukhtar rakhne ke liye physiotherapy",
      } as Localized,
    ],
  },
};

/**
 * Leadership messages.
 * TODO: replace the placeholder names, photos and quotes with the real ones.
 * Put photos in /public/images/ and set `image` (e.g. "/images/director.jpg").
 * While `image` is empty, a neutral placeholder is shown.
 */
const leaders = [
  {
    key: "director",
    image: "/dr.jpg", // e.g. "/images/director.jpg"
    name: {
      en: "Director Name",
      ur: "ڈائریکٹر کا نام",
      roman: "Director ka naam",
    } as Localized,
    role: {
      en: "Dr. Shahla T. Sohail, HPWS",
      ur: "ڈاکٹر شہلا سہیل , HPWS",
      roman: "Dr. Shahla T. Sohail, HPWS",
    } as Localized,
    heading: {
      en: "A message from our Director",
      ur: "ہمارے ڈائریکٹر کا پیغام",
      roman: "Hamare Director ka paigham",
    } as Localized,
    quote: {
      en: "No family should face hemophilia alone. Every call we answer and every patient we guide brings us one step closer to a community where nobody is left behind.",
      ur: "کسی بھی خاندان کو ہیموفیلیا کا سامنا اکیلے نہیں کرنا چاہیے۔ ہر کال جس کا ہم جواب دیتے ہیں اور ہر مریض جس کی ہم رہنمائی کرتے ہیں ہمیں ایسے معاشرے کے قریب لے جاتا ہے جہاں کوئی پیچھے نہ رہے۔",
      roman:
        "Kisi bhi khandan ko hemophilia ka samna akele nahi karna chahiye. Har call jis ka hum jawab dete hain aur har mareez jis ki hum rehnumai karte hain hamein aise muashre ke qareeb le jata hai jahan koi peeche na rahe.",
    } as Localized,
  },
  {
    key: "ceo",
    image: "/ceo.jpg", // e.g. "/images/ceo.jpg"
    name: {
      en: "Malik Fareed Maqsood",
      ur: "فرید مقصود ملک",
      roman: "Malik Fareed Maqsood",
    } as Localized,
    role: {
      en: "Chief Executive Officer, HPWS",
      ur: "چیف ایگزیکٹو آفیسر، HPWS",
      roman: "Chief Executive Officer, HPWS",
    } as Localized,
    heading: {
      en: "A message from our CEO",
      ur: "ہمارے سی ای او کا پیغام",
      roman: "Hamare CEO ka paigham",
    } as Localized,
    quote: {
      en: "Our struggle is to find and secure the best ways to give people with hemophilia more advanced treatment, and we will keep working until they receive the care they deserve.",
      ur: "ہماری جدوجہد یہ ہے کہ ہم ہیموفیلیا کے مریضوں کو مزید جدید علاج فراہم کرنے کے بہترین طریقے تلاش کریں اور حاصل کریں، اور ہم اس وقت تک کوشش جاری رکھیں گے جب تک انہیں وہ علاج نہ مل جائے جس کے وہ حق دار ہیں۔",
      roman:
        "Hamari jaddojehad yeh hai ke hum hemophilia ke mareezon ko mazeed jadeed ilaaj faraham karne ke behtareen tareeqay talash karein aur hasil karein, aur hum us waqt tak koshish jaari rakhenge jab tak unhein woh ilaaj na mil jaye jis ke woh haqdaar hain.",
    } as Localized,
  },
];

type Leader = (typeof leaders)[number];

/** One leadership block. `imageFirst` controls the zig-zag (image+text / text+image). */
function LeaderMessage({
  leader,
  imageFirst,
}: {
  leader: Leader;
  imageFirst: boolean;
}) {
  const { lang } = useLang();

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <Reveal className={imageFirst ? "" : "md:order-2"}>
        <Card className="overflow-hidden p-0">
          <div className="relative aspect-[4/3] w-full bg-coral">
            {leader.image ? (
              <Image
                src={leader.image}
                alt={pick(leader.name, lang)}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                unoptimized={true}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-crimson-700">
                <User className="h-14 w-14" aria-hidden="true" />
              </div>
            )}
          </div>
        </Card>
      </Reveal>

      <Reveal delay={0.05} className={imageFirst ? "" : "md:order-1"}>
        <div>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral text-crimson-700">
            <Quote className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="text-2xl font-bold text-body">
            {pick(leader.heading, lang)}
          </h3>
          <blockquote className="mt-3 text-base leading-relaxed text-muted">
            {pick(leader.quote, lang)}
          </blockquote>
          <div className="mt-5 border-s-4 border-crimson-700 ps-4">
            <p className="font-semibold text-body">{pick(leader.name, lang)}</p>
            <p className="text-sm text-muted">{pick(leader.role, lang)}</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

export default function AboutView() {
  const { lang, dir } = useLang();
  const t = useT();

  return (
    <div dir={dir}>
      <Section>
        <SectionHeading
          eyebrow={t("nav_about")}
          title={site.orgFullName}
          description={pick(content.intro, lang)}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {content.values.map((v, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <Card className="h-full">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral text-crimson-700">
                  <v.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-body">
                  {pick(v.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pick(v.body, lang)}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 1. image + content */}
      <Section muted>
        <LeaderMessage leader={leaders[1]} imageFirst />
      </Section>

      {/* 2. content + image (Director) */}
      <Section>
        <LeaderMessage leader={leaders[0]} imageFirst={false} />
      </Section>

      {/* 3. image + content (CEO) */}
      <Section muted>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Reveal>
            <Card className="overflow-hidden p-0">
              <div className="relative aspect-[4/3] w-full bg-coral">
                {content.image.src ? (
                  <Image
                    src={content.image.src}
                    alt={pick(content.image.alt, lang)}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    unoptimized={true}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-crimson-700">
                    <ImageIcon className="h-12 w-12" aria-hidden="true" />
                  </div>
                )}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.05}>
            <div>
              <h2 className="text-2xl font-bold text-body">
                {pick(content.goal.title, lang)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {pick(content.goal.body, lang)}
              </p>
              <ul className="mt-5 space-y-3">
                {content.goal.points.map((p, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-body"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-crimson-700"
                      aria-hidden="true"
                    />
                    <span>{pick(p, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
