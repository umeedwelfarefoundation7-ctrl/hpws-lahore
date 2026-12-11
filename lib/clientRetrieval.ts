/**
 * Fully client-side retrieval for the static chatbot — no Python, no server, no LLM.
 *
 * Pure JS/TS multilingual retrieval pipeline (English, Urdu, Roman Urdu):
 * 1. Unicode + Urdu/Arabic normalization & Roman Urdu phonetic canonicalization
 * 2. Multilingual stopword filtering + lightweight English stemming + synonym expansion
 * 3. Field-weighted BM25 + bigram phrase scoring + bounded typo-tolerant fuzzy matching
 * 4. Word-boundary emergency detection (with negation guard) & greeting/thanks handling
 */

import knowledgeData from "@/data/knowledge.json";
import emergencyData from "@/data/emergency-guidance.json";
import type {
  ChatResult,
  EmergencyGuidance,
  KnowledgeItem,
  RetrievalMatch,
} from "./types";

const knowledge = knowledgeData as KnowledgeItem[];
const emergencies = emergencyData as EmergencyGuidance[];

const THRESHOLD = 0.22;
const RELATED_MIN = 0.12;
const BM25_K1 = 1.2;
const BM25_B = 0.65;

const STOPWORDS = new Set([
  // English
  "the", "a", "an", "and", "or", "but", "if", "of", "to", "in", "on", "for",
  "with", "at", "by", "from", "is", "are", "was", "were", "be", "been", "being",
  "do", "does", "did", "can", "could", "would", "should", "will", "may", "might",
  "i", "you", "he", "she", "it", "we", "they", "me", "my", "your", "our", "their",
  "this", "that", "these", "those", "what", "which", "who", "whom", "how", "when",
  "where", "why", "please", "pls", "plz", "have", "has", "had", "about", "tell",
  "give", "want", "need", "know", "get", "any", "some", "there", "here", "just", "not",
  // Roman Urdu
  "kya", "hai", "hain", "tha", "thi", "the", "ka", "ke", "ki", "ko", "se", "mein",
  "main", "aur", "ya", "ho", "hota", "hoti", "hote", "kaise", "kaun", "kon", "kahan",
  "kab", "kyun", "karna", "karein", "karo", "karoon", "karen", "sakta", "sakti",
  "sakte", "batao", "batayein", "mujhe", "hum", "aap", "tum", "ye", "woh", "ab",
  "koi", "kuch", "liye", "par", "pe", "tak", "bhi", "nahi", "na", "ji",
  // Urdu
  "کیا", "ہے", "ہیں", "تھا", "تھی", "تھے", "کا", "کے", "کی", "کو", "سے", "میں",
  "اور", "یا", "ہو", "کیسے", "کون", "کہاں", "کب", "کیوں", "براہ", "کرم", "مجھے",
  "بتائیں", "آپ", "ہم", "یہ", "وہ", "کوئی", "کچھ", "لیے", "پر", "تک", "بھی", "جی",
]);

/** Canonical concept mapping across English, Roman Urdu, and Urdu. */
const SYNONYMS: Record<string, string> = {
  // Condition & types
  haemophilia: "hemophilia",
  hemophelia: "hemophilia",
  viii: "8",
  ix: "9",
  type: "types",
  kind: "types",
  kinds: "types",
  aqsam: "types",
  qism: "types",
  اقسام: "types",
  قسم: "types",

  // Bleeding & symptoms
  bleed: "bleeding",
  bleeds: "bleeding",
  khoon: "bleeding",
  khun: "bleeding",
  khon: "bleeding",
  خون: "bleeding",
  bruise: "bruising",
  bruises: "bruising",
  neel: "bruising",
  nil: "bruising",
  نیل: "bruising",
  swell: "swelling",
  swollen: "swelling",
  soojan: "swelling",
  sujan: "swelling",
  سوجن: "swelling",
  pain: "pain",
  painful: "pain",
  dard: "pain",
  درد: "pain",
  symptom: "symptoms",
  sign: "symptoms",
  signs: "symptoms",
  alamat: "symptoms",
  alamaat: "symptoms",
  علامات: "symptoms",

  // Cure & treatment
  cure: "curable",
  treatment: "curable",
  treatable: "curable",
  ilaj: "curable",
  ilaaj: "curable",
  elaj: "curable",
  علاج: "curable",

  // Children & school
  child: "children",
  kid: "children",
  kids: "children",
  bacha: "children",
  bachay: "children",
  bache: "children",
  bachon: "children",
  بچہ: "children",
  بچے: "children",
  بچوں: "children",
  study: "school",
  play: "school",
  khel: "school",
  کھیل: "school",
  اسکول: "school",

  // Registration & documents
  register: "registration",
  enroll: "registration",
  enrol: "registration",
  admission: "registration",
  dakhla: "registration",
  appointment: "registration",
  اپائنٹمنٹ: "registration",
  رجسٹریشن: "registration",
  document: "documents",
  paper: "documents",
  papers: "documents",
  kaghaz: "documents",
  kaghazat: "documents",
  dastawaizat: "documents",
  دستاویزات: "documents",
  report: "reports",
  bform: "bform",
  cnic: "cnic",

  // Physiotherapy
  physio: "physiotherapy",
  physiotherapist: "physiotherapy",
  rehab: "physiotherapy",
  rehabilitation: "physiotherapy",
  exercise: "physiotherapy",
  exercises: "physiotherapy",
  warjish: "physiotherapy",
  ورزش: "physiotherapy",
  فزیوتھراپی: "physiotherapy",
  joint: "joints",
  جوڑ: "joints",
  جوڑوں: "joints",

  // Donations & Zakat
  donate: "donations",
  donating: "donations",
  donation: "donations",
  charity: "donations",
  sadqa: "donations",
  sadaqah: "donations",
  atiya: "donations",
  atiyaat: "donations",
  عطیہ: "donations",
  عطیات: "donations",
  zakaat: "zakat",
  زکوۃ: "zakat",
  زکوہ: "zakat",
  زکواۃ: "zakat",
  bank: "bankislami",
  account: "bankislami",
  iban: "bankislami",

  // Financial support & partners
  financial: "support",
  money: "support",
  aid: "support",
  assistance: "support",
  mali: "support",
  maali: "support",
  madad: "support",
  مالی: "support",
  معاونت: "support",
  مدد: "support",
  free: "support",
  cost: "support",
  fee: "support",
  fees: "support",

  // Contact, location, hours
  phone: "helpline",
  call: "helpline",
  number: "helpline",
  mobile: "helpline",
  whatsapp: "helpline",
  contact: "helpline",
  rabta: "helpline",
  raabta: "helpline",
  رابطہ: "helpline",
  فون: "helpline",
  نمبر: "helpline",
  location: "address",
  where: "address",
  map: "address",
  directions: "address",
  place: "address",
  pata: "address",
  jagah: "address",
  پتہ: "address",
  hour: "hours",
  timing: "hours",
  timings: "hours",
  open: "hours",
  close: "hours",
  schedule: "hours",
  waqt: "hours",
  auqaat: "hours",
  اوقات: "hours",

  // Safety & medicines
  safe: "safety",
  precaution: "safety",
  precautions: "safety",
  ehtiyat: "safety",
  ehtiyaat: "safety",
  parhez: "safety",
  احتیاط: "safety",
  medicine: "medicines",
  medication: "medicines",
  drug: "medicines",
  painkiller: "medicines",
  dawa: "medicines",
  dawai: "medicines",
  dawaiyan: "medicines",
  دوا: "medicines",
  ادویات: "medicines",
  brufen: "ibuprofen",
  disprin: "aspirin",

  // Head injury
  sar: "head",
  سر: "head",
  chot: "injury",
  choot: "injury",
  zakhm: "injury",
  wound: "injury",
  چوٹ: "injury",

  // Leadership
  director: "director",
  shahla: "director",
  sohail: "director",
  ڈائریکٹر: "director",
};

const GREETING_WORDS = new Set([
  "hi", "hello", "hey", "hlo", "salam", "salaam", "assalam", "assalamualaikum",
  "aoa", "alaikum", "hy", "greetings", "morning", "evening",
  "سلام", "السلام", "علیکم", "ہیلو",
]);

const THANKS_WORDS = new Set([
  "thanks", "thank", "thankyou", "thx", "ty", "shukriya", "shukria",
  "jazakallah", "jazak", "mehrbani", "شکریہ", "مہربانی",
]);

/** Normalize English, Roman Urdu, and Urdu script consistently. */
export function normalizeText(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    // Strip Urdu/Arabic diacritics & tatweel
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
    // Normalize Arabic/Urdu letter variants
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ةهھ]/g, "ہ")
    .replace(/[أإآ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ی")
    // Convert Arabic-Indic & Urdu digits to ASCII
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    // Keep letters, numbers, and whitespace
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Lightweight English suffix stemmer + Roman Urdu vowel normalization. */
function stemToken(token: string): string {
  if (!/^[a-z]+$/.test(token) || token.length <= 3) return token;

  let t = token;
  if (t.endsWith("ations") && t.length > 7) t = t.slice(0, -6) + "ate";
  else if (t.endsWith("ation") && t.length > 6) t = t.slice(0, -5) + "ate";
  else if (t.endsWith("ities") && t.length > 6) t = t.slice(0, -5) + "ity";
  else if (t.endsWith("ies") && t.length > 4) t = t.slice(0, -3) + "y";
  else if (t.endsWith("ing") && t.length > 5) t = t.slice(0, -3);
  else if (t.endsWith("ed") && t.length > 4) t = t.slice(0, -2);
  else if (/(ss|x|z|ch|sh)es$/.test(t) && t.length > 4) t = t.slice(0, -2);
  else if (t.endsWith("s") && !t.endsWith("ss") && !t.endsWith("is") && !t.endsWith("us") && t.length > 3) {
    t = t.slice(0, -1);
  }
  return t;
}

/** Canonicalize a single token via synonym lookup and stemming. */
function canonicalizeToken(raw: string): string {
  if (SYNONYMS[raw]) return SYNONYMS[raw];
  const stemmed = stemToken(raw);
  if (SYNONYMS[stemmed]) return SYNONYMS[stemmed];
  return stemmed;
}

/** Tokenize and filter stopwords, keeping meaningful bigrams like factor_8 / hemophilia_a. */
export function tokenize(text: string): string[] {
  const norm = normalizeText(text);
  if (!norm) return [];

  const rawWords = norm.split(" ");
  const hasContextWord = rawWords.some(
    (rw) => rw === "factor" || rw === "hemophilia" || rw === "haemophilia" || rw === "type" || rw === "types"
  );
  const tokens: string[] = [];

  for (let i = 0; i < rawWords.length; i++) {
    const w = rawWords[i];
    if (!w) continue;

    // Allow single-character tokens only in meaningful contexts (e.g., "factor 8 and 9", "hemophilia a")
    const prev = i > 0 ? rawWords[i - 1] : "";
    const isPairedSingle =
      w.length === 1 &&
      ((hasContextWord && (w === "8" || w === "9")) ||
        ((w === "a" || w === "b") &&
          (prev === "hemophilia" || prev === "haemophilia" || prev === "type")));

    if (w.length <= 1 && !isPairedSingle) continue;
    if (STOPWORDS.has(w)) continue;

    const canon = canonicalizeToken(w);
    if (!STOPWORDS.has(canon)) {
      tokens.push(canon);
    }
  }

  return tokens;
}

function buildBigrams(tokens: string[]): string[] {
  const bigrams: string[] = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    if (tokens[i] !== tokens[i + 1]) {
      bigrams.push(`${tokens[i]}_${tokens[i + 1]}`);
    }
  }
  return bigrams;
}

/** Bounded Levenshtein distance (returns maxDist + 1 if exceeded). */
function boundedEditDistance(a: string, b: string, maxDist: number): number {
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  const m = a.length;
  const n = b.length;
  let prev = new Array<number>(n + 1);
  let curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (curr[j] < rowMin) rowMin = curr[j];
    }
    if (rowMin > maxDist) return maxDist + 1;
    [prev, curr] = [curr, prev];
  }
  return prev[n];
}

// --- Precomputed BM25 Inverted Index ---

interface IndexedDoc {
  item: KnowledgeItem;
  tf: Map<string, number>;
  bigrams: Set<string>;
  length: number;
}

const docs: IndexedDoc[] = knowledge.map((item) => {
  const tf = new Map<string, number>();
  const addTokens = (tokens: string[], weight: number) => {
    for (const tok of tokens) {
      tf.set(tok, (tf.get(tok) ?? 0) + weight);
    }
  };

  const qTokens = [
    ...tokenize(item.question.en),
    ...tokenize(item.question.ur),
    ...tokenize(item.question.roman),
  ];
  const kwTokens = (item.keywords ?? []).flatMap((kw) => tokenize(kw));
  const catTokens = tokenize(item.category);
  const aTokens = [
    ...tokenize(item.answer.en),
    ...tokenize(item.answer.ur),
    ...tokenize(item.answer.roman),
  ];

  addTokens(qTokens, 2.4);
  addTokens(kwTokens, 2.0);
  addTokens(catTokens, 1.3);
  addTokens(aTokens, 1.0);

  const bigrams = new Set<string>([
    ...buildBigrams(tokenize(item.question.en)),
    ...buildBigrams(tokenize(item.question.ur)),
    ...buildBigrams(tokenize(item.question.roman)),
    ...buildBigrams(kwTokens),
  ]);

  let length = 0;
  for (const w of tf.values()) length += w;

  return { item, tf, bigrams, length };
});

const N = docs.length;
const avgDocLen = docs.reduce((sum, d) => sum + d.length, 0) / Math.max(1, N);

const docFreq = new Map<string, number>();
for (const doc of docs) {
  for (const term of doc.tf.keys()) {
    docFreq.set(term, (docFreq.get(term) ?? 0) + 1);
  }
}

const vocab = Array.from(docFreq.keys());

function idf(term: string): number {
  const df = docFreq.get(term) ?? 0;
  return Math.log(1 + (N - df + 0.5) / (df + 0.5));
}

function findFuzzyMatch(token: string): { term: string; factor: number } | null {
  if (token.length < 4) return null;
  const maxDist = token.length >= 6 ? 2 : 1;
  let bestTerm: string | null = null;
  let bestDist = maxDist + 1;

  for (const candidate of vocab) {
    if (candidate.includes("_")) continue;
    const dist = boundedEditDistance(token, candidate, maxDist);
    if (dist < bestDist) {
      bestDist = dist;
      bestTerm = candidate;
      if (dist === 1 && token.length < 7) break;
    }
  }

  if (!bestTerm) return null;
  return { term: bestTerm, factor: bestDist === 1 ? 0.78 : 0.62 };
}

/** Word-boundary phrase check on normalized text. */
function hasPhrase(normText: string, normPhrase: string): boolean {
  if (!normPhrase) return false;
  const paddedText = ` ${normText} `;
  const paddedPhrase = ` ${normPhrase} `;
  return paddedText.includes(paddedPhrase);
}

const NEGATION_RE = /\b(not|no|never|without|non)\s+(an?\s+)?(emergency|bleeding|urgent)\b/;

export function detectEmergency(message: string): EmergencyGuidance | null {
  const normMsg = normalizeText(message);
  if (!normMsg || NEGATION_RE.test(normMsg)) return null;

  for (const e of emergencies) {
    if (!e.approved) continue;
    if (e.triggers.some((t) => hasPhrase(normMsg, normalizeText(t)))) {
      return e;
    }
  }
  return null;
}

function detectGreetingOrThanks(message: string): KnowledgeItem | null {
  const words = normalizeText(message).split(" ").filter(Boolean);
  if (words.length === 0 || words.length > 5) return null;

  const isGreeting = words.every((w) => GREETING_WORDS.has(w) || STOPWORDS.has(w) || w === "o") &&
    words.some((w) => GREETING_WORDS.has(w));
  if (isGreeting) {
    return {
      id: 0,
      category: "assistant",
      question: {
        en: "Hello",
        ur: "سلام",
        roman: "Assalam o Alaikum",
      },
      answer: {
        en: "Hello! How can I help you today? You can ask about hemophilia, symptoms, types, patient registration, physiotherapy, donations, or our helpline.",
        ur: "السلام علیکم! میں آج آپ کی کیا مدد کر سکتا ہوں؟ آپ ہیموفیلیا، علامات، اقسام، رجسٹریشن، فزیوتھراپی، عطیات یا ہیلپ لائن کے بارے میں پوچھ سکتے ہیں۔",
        roman: "Assalam o Alaikum! Main aaj aap ki kya madad kar sakta hoon? Aap hemophilia, alamaat, types, registration, physiotherapy, donations ya helpline ke bare mein pooch sakte hain.",
      },
    };
  }

  const isThanks = words.every((w) => THANKS_WORDS.has(w) || STOPWORDS.has(w)) &&
    words.some((w) => THANKS_WORDS.has(w));
  if (isThanks) {
    return {
      id: 0,
      category: "assistant",
      question: {
        en: "Thank you",
        ur: "شکریہ",
        roman: "Shukriya",
      },
      answer: {
        en: "You're welcome! Let me know if you have any other questions, or call our helpline 0311 1333031 (Mon–Sat, 9 AM – 5 PM).",
        ur: "خوش آمدید! اگر کوئی اور سوال ہو تو ضرور پوچھیں، یا ہماری ہیلپ لائن 03111333031 (پیر تا ہفتہ، صبح 9 تا شام 5) پر کال کریں۔",
        roman: "Khush aamdeed! Agar koi aur sawal ho to zaroor poochein, ya hamari helpline 0311 1333031 (Mon–Sat, 9 AM – 5 PM) par call karein.",
      },
    };
  }

  return null;
}

const STARTER_IDS = [1, 5, 10];

export function retrieve(message: string): ChatResult {
  const emergency = detectEmergency(message);

  const conversational = detectGreetingOrThanks(message);
  if (conversational && !emergency) {
    const starterRelated: RetrievalMatch[] = knowledge
      .filter((k) => STARTER_IDS.includes(k.id))
      .map((k) => ({
        id: k.id,
        question: k.question,
        answer: k.answer,
        category: k.category,
        score: 1,
      }));
    return {
      best: {
        id: conversational.id,
        question: conversational.question,
        answer: conversational.answer,
        category: conversational.category,
        score: 1,
      },
      related: starterRelated,
      belowThreshold: false,
      emergency: null,
    };
  }

  const normMsg = normalizeText(message);
  const rawTokens = tokenize(message);
  const qTokens = NEGATION_RE.test(normMsg)
    ? rawTokens.filter((t) => t !== "emergency" && t !== "bleeding" && t !== "urgent")
    : rawTokens;
  const uniqueQueryTerms = Array.from(new Set(qTokens));
  const qBigrams = buildBigrams(qTokens);

  if (uniqueQueryTerms.length === 0) {
    return {
      best: null,
      related: [],
      belowThreshold: true,
      emergency,
    };
  }

  // Resolve each query token to exact corpus term or fuzzy match
  const resolvedTerms: { term: string; weight: number }[] = [];
  for (const qt of uniqueQueryTerms) {
    if (docFreq.has(qt)) {
      resolvedTerms.push({ term: qt, weight: 1.0 });
    } else {
      const fuzzy = findFuzzyMatch(qt);
      if (fuzzy) {
        resolvedTerms.push({ term: fuzzy.term, weight: fuzzy.factor });
      } else {
        resolvedTerms.push({ term: qt, weight: 1.0 });
      }
    }
  }

  // Normalization denominator: theoretical ideal BM25 score for this query
  const maxTheoretical = resolvedTerms.reduce((sum, rt) => {
    const termIdf = docFreq.has(rt.term) ? idf(rt.term) : Math.log(1 + N);
    return sum + termIdf * (BM25_K1 + 1) * 0.85;
  }, 0);

  const ranked = docs
    .map((doc) => {
      let rawScore = 0;

      for (const rt of resolvedTerms) {
        const tf = doc.tf.get(rt.term) ?? 0;
        if (tf === 0) continue;
        const termIdf = idf(rt.term);
        const tfNorm =
          (tf * (BM25_K1 + 1)) /
          (tf + BM25_K1 * (1 - BM25_B + BM25_B * (doc.length / avgDocLen)));
        rawScore += termIdf * tfNorm * rt.weight;
      }

      // Bigram phrase bonus
      let bigramBonus = 0;
      for (const bg of qBigrams) {
        if (doc.bigrams.has(bg)) bigramBonus += 0.14;
      }

      const normalized =
        maxTheoretical > 0 ? Math.min(1, rawScore / maxTheoretical + bigramBonus) : 0;

      return { item: doc.item, score: normalized };
    })
    .sort((a, b) => b.score - a.score);

  const toMatch = (r: { item: KnowledgeItem; score: number }): RetrievalMatch => ({
    id: r.item.id,
    question: r.item.question,
    answer: r.item.answer,
    category: r.item.category,
    score: Number(r.score.toFixed(4)),
  });

  const top = ranked.slice(0, 3).map(toMatch);
  const best = top[0] ?? null;
  const belowThreshold = !best || best.score < THRESHOLD;

  return {
    best: belowThreshold ? null : best,
    related: top.slice(1).filter((m) => m.score >= RELATED_MIN),
    belowThreshold,
    emergency,
  };
}
