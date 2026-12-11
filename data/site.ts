/**
 * Central site configuration — edit these values to update the whole site.
 *
 * Verified values below were supplied by the organisation. Items still marked
 * with PLACEHOLDER must be confirmed before publishing.
 */

export const PLACEHOLDER = "[To be provided]";

export const site = {
  orgShortName: "HPWS",
  orgFullName: "Hemophilia Patients Welfare Society",
  tagline: "Awareness, care and support for people living with hemophilia.",
  description:
    "Hemophilia Patients Welfare Society (HPWS) supports hemophilia patients and their families in Lahore with awareness, patient registration, emergency guidance, doctor consultation and physiotherapy — in English, Urdu and Roman Urdu.",

  contact: {
    // Verified
    address: "Inside Chughtai Lab, Old Building, 10 Jail Rd, Gulberg V, Lahore",
    helpline: "0311 1333031",
    helplineRaw: "03111333031",
    hours: "Monday – Saturday, 9:00 AM – 5:00 PM",
    // Not yet provided — leave blank/placeholder until confirmed
    email: PLACEHOLDER,
    // Add a Google Maps embed URL once confirmed
    mapEmbedUrl:
      "https://www.google.com/maps?q=Chughtai+Lab+Jail+Road+Gulberg+Lahore&output=embed",
  },

  social: {
    facebook: "https://www.facebook.com/hpws.org.pk",
    instagram: "",
    linkedin: "",
    youtube: "",
    twitter: "",
  },

  donations: {
    general: {
      // Verified BankIslami account
      accountTitle: "Hemophilia Patients Welfare Society",
      bankName: "BankIslami",
      accountNumber: "205300005150201",
      iban: "PK39BKIP0205300005150201",
      qrImage: "",
      suggestedAmounts: [1000, 2500, 5000, 10000],
      currency: "PKR",
      instructions:
        "Please use the exact BankIslami account details shown here. After transferring, you may share your transaction reference with us via the helpline so we can acknowledge your contribution.",
    },
    zakat: {
      // Zakat account not yet provided — keep separate from general donations
      accountTitle: PLACEHOLDER,
      bankName: PLACEHOLDER,
      accountNumber: PLACEHOLDER,
      iban: PLACEHOLDER,
      qrImage: "",
      suggestedAmounts: [2500, 5000, 10000, 25000],
      currency: "PKR",
      eligibilityNote:
        "Zakat is collected and distributed in accordance with Shariah guidelines and is kept entirely separate from general donations.",
      utilisationNote:
        "Zakat utilisation is tracked separately from general donations to ensure transparency.",
      instructions:
        "Zakat account details will be published here once confirmed. Zakat funds are always kept separate from general donations.",
    },
  },

  // Leadership — name supplied by the organisation. The message is an editable
  // placeholder. We intentionally do NOT publish any individual's private
  // medical information; add the director's own words below.
  leadership: {
    name: "Dr. Shahla Sohail",
    role: "Director",
    photo: "", // add /images/director.jpg once available
    message: {
      en: "[Director's message — add the director's own words here. This is placeholder text managed by the organisation.]",
      ur: "[ڈائریکٹر کا پیغام — یہاں ڈائریکٹر کے اپنے الفاظ شامل کریں۔ یہ عارضی متن ہے۔]",
      roman:
        "[Director ka paigham — yahan director ke apne alfaaz shamil karein. Ye placeholder text hai.]",
    },
  },

  // Physiotherapy feature — doctor image and an embeddable video/profile iframe.
  physiotherapyDoctor: {
    name: "Dr. Umar Khawaja",
    role: "Physiotherapist",
    photo: "/doc.jpg", // add /images/physio-doctor.jpg once available
    // Paste a YouTube/Vimeo embed URL (or a profile embed) once available.
    iframeUrl: "",
  },
} as const;

export type SiteConfig = typeof site;
