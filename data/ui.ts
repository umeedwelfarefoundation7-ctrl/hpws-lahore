import type { Localized } from "@/lib/i18n";

/** UI chrome strings (navigation, buttons, labels) in all three languages. */
export const ui = {
  // Navigation
  nav_home: { en: "Home", ur: "ہوم", roman: "Home" },
  nav_about: { en: "About", ur: "ہمارے بارے میں", roman: "About" },
  nav_hemophilia: { en: "Hemophilia", ur: "ہیموفیلیا", roman: "Hemophilia" },
  nav_emergency: { en: "Emergency", ur: "ایمرجنسی", roman: "Emergency" },
  nav_physiotherapy: {
    en: "Physiotherapy",
    ur: "فزیوتھراپی",
    roman: "Physiotherapy",
  },
  nav_registration: {
    en: "Registration",
    ur: "رجسٹریشن",
    roman: "Registration",
  },
  nav_education: {
    en: "Patient Education",
    ur: "مریضوں کی تعلیم",
    roman: "Patient Education",
  },
  nav_stories: { en: "Stories", ur: "کہانیاں", roman: "Kahaniyan" },
  nav_partners: { en: "Partners", ur: "شراکت دار", roman: "Partners" },
  nav_donations: { en: "Donations", ur: "عطیات", roman: "Atiyaat" },
  nav_contact: { en: "Contact", ur: "رابطہ", roman: "Contact" },
  nav_director: {
    en: "Director's Message",
    ur: "ڈائریکٹر کا پیغام",
    roman: "Director ka Paigham",
  },
  nav_services: {
    en: "Our Services",
    ur: "ہماری خدمات",
    roman: "Hamari Services",
  },
  nav_about_us: {
    en: "About Us",
    ur: "ہمارے بارے میں",
    roman: "Hamare Baare Mein",
  },

  // Buttons / CTAs
  btn_donate: { en: "Donate", ur: "عطیہ دیں", roman: "Atiya Dein" },
  btn_donate_now: {
    en: "Donate Now",
    ur: "ابھی عطیہ دیں",
    roman: "Abhi Atiya Dein",
  },
  btn_get_support: {
    en: "Get Support",
    ur: "مدد حاصل کریں",
    roman: "Madad Hasil Karein",
  },
  btn_register: {
    en: "Register / Appointment",
    ur: "رجسٹریشن / اپائنٹمنٹ",
    roman: "Registration / Appointment",
  },
  btn_learn_more: {
    en: "Learn more",
    ur: "مزید جانیں",
    roman: "Mazeed Janein",
  },
  btn_read_more: { en: "Read more", ur: "مزید پڑھیں", roman: "Mazeed Parhein" },
  btn_read_story: {
    en: "Read full story",
    ur: "مکمل کہانی پڑھیں",
    roman: "Mukammal Kahani Parhein",
  },
  btn_view_all: { en: "View all", ur: "سب دیکھیں", roman: "Sab Dekhein" },
  btn_back_home: { en: "Back to home", ur: "واپس ہوم پر", roman: "Wapas Home" },
  btn_general_donation: {
    en: "General Donation",
    ur: "عام عطیہ",
    roman: "Aam Atiya",
  },
  btn_give_zakat: { en: "Give Zakat", ur: "زکوٰۃ دیں", roman: "Zakat Dein" },
  btn_call_helpline: {
    en: "Call helpline",
    ur: "ہیلپ لائن پر کال کریں",
    roman: "Helpline Call Karein",
  },
  btn_send: { en: "Send", ur: "بھیجیں", roman: "Bhejein" },
  btn_send_message: {
    en: "Send message",
    ur: "پیغام بھیجیں",
    roman: "Paigham Bhejein",
  },

  // Footer
  footer_quick_links: {
    en: "Quick Links",
    ur: "فوری روابط",
    roman: "Quick Links",
  },
  footer_support: { en: "Support", ur: "سپورٹ", roman: "Support" },
  footer_donations: {
    en: "Donations & Zakat",
    ur: "عطیات و زکوٰۃ",
    roman: "Atiyaat & Zakat",
  },
  footer_contact: { en: "Contact", ur: "رابطہ", roman: "Contact" },
  footer_privacy: {
    en: "Privacy Policy",
    ur: "پرائیویسی پالیسی",
    roman: "Privacy Policy",
  },
  footer_terms: {
    en: "Terms & Conditions",
    ur: "شرائط و ضوابط",
    roman: "Shara'it o Zawabit",
  },
  footer_rights: {
    en: "All Rights Reserved.",
    ur: "جملہ حقوق محفوظ ہیں۔",
    roman: "Jumla Huqooq Mahfooz Hain.",
  },
  footer_helpline: { en: "Helpline", ur: "ہیلپ لائن", roman: "Helpline" },
  footer_hours: { en: "Hours", ur: "اوقات", roman: "Auqaat" },

  // Chatbot
  chat_title: {
    en: "HPWS Assistant",
    ur: "ایچ پی ڈبلیو ایس اسسٹنٹ",
    roman: "HPWS Assistant",
  },
  chat_subtitle: {
    en: "Answers from approved info",
    ur: "منظور شدہ معلومات سے جوابات",
    roman: "Approved maloomat se jawabat",
  },
  chat_placeholder: {
    en: "Ask a question…",
    ur: "سوال پوچھیں…",
    roman: "Sawal poochein…",
  },
  chat_welcome: {
    en: "Hello! I can answer questions about hemophilia, our services, registration, donations and emergencies using approved information. I do not provide medical diagnosis. How can I help?",
    ur: "السلام علیکم! میں ہیموفیلیا، ہماری خدمات، رجسٹریشن، عطیات اور ایمرجنسی کے بارے میں منظور شدہ معلومات سے جواب دے سکتا ہوں۔ میں طبی تشخیص فراہم نہیں کرتا۔ میں کیسے مدد کر سکتا ہوں؟",
    roman:
      "Assalam o Alaikum! Main hemophilia, hamari services, registration, atiyaat aur emergency ke baare mein approved maloomat se jawab de sakta hoon. Main medical diagnosis nahi deta. Main kaise madad karoon?",
  },
  chat_searching: {
    en: "Searching approved information…",
    ur: "معلومات تلاش کی جا رہی ہے…",
    roman: "Maloomat talash ki ja rahi hai…",
  },
  chat_emergency: {
    en: "Emergency guidance",
    ur: "ایمرجنسی رہنمائی",
    roman: "Emergency Rehnumai",
  },
  chat_related: {
    en: "Related questions",
    ur: "متعلقہ سوالات",
    roman: "Mutaalliqa Sawalat",
  },
  chat_fallback: {
    en: "I'm not sure I have a confident answer to that. You can rephrase, browse the site, or call our helpline. In an emergency, seek immediate medical care.",
    ur: "مجھے اس کا یقینی جواب معلوم نہیں۔ آپ سوال دوبارہ لکھیں، ویب سائٹ دیکھیں، یا ہیلپ لائن پر کال کریں۔ ایمرجنسی میں فوری طبی مدد حاصل کریں۔",
    roman:
      "Mujhe iska yaqeeni jawab maloom nahi. Aap sawal dubara likhein, website dekhein, ya helpline call karein. Emergency mein foran medical help lein.",
  },
  chat_reset: {
    en: "Reset conversation",
    ur: "گفتگو دوبارہ شروع کریں",
    roman: "Guftagu reset karein",
  },
} satisfies Record<string, Localized>;

export type UIKey = keyof typeof ui;
