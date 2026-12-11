# HPWS — Hemophilia Patients Welfare Society (Lahore)

A modern, responsive, accessible, **static** website for HPWS, built with
**Next.js (App Router) + TypeScript + Tailwind CSS**, with **framer-motion**
animations and a **client-side chatbot that uses NO server and NO LLM**.

The site is **trilingual — English, Urdu (RTL) and Roman Urdu** — with a
language switcher in the navbar and in the chat. All content lives in separate,
easy-to-edit JSON files.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

### Deploy to Vercel (recommended)

Push the project to GitHub and import it on [vercel.com](https://vercel.com) —
Vercel auto-detects Next.js and deploys. No settings needed.

Every page is still **statically pre-rendered (SSG)**, so it's fast and cheap,
but Vercel also runs **Image Optimization** (resizing + AVIF/WebP) on the
images automatically. There is no server logic, database or API to configure.

```bash
npm run build      # production build (Vercel runs this for you)
```

> Need a pure-static host with no Node (e.g. GitHub Pages / cPanel)? Add
> `output: "export"` and `images: { unoptimized: true }` back to
> `next.config.mjs` and `npm run build` will emit a static `out/` folder — the
> trade-off is losing Vercel's automatic image optimization.

---

## Highlights

- **Statically pre-rendered + Vercel Image Optimization.** No admin panel,
  no API routes, no server/database. Images use `next/image` (optimized,
  lazy-loaded, AVIF/WebP) via Vercel.
- **Optimised bundle.** Icons are tree-shaken (`optimizePackageImports`) and
  framer-motion is lazy-loaded (`LazyMotion` + the `m` component), keeping the
  shared JS small.
- **Trilingual** EN / UR / Roman Urdu with a switcher; Urdu renders right-to-left.
- **Chatbot runs entirely in the browser** — lexical similarity + cosine over a
  JSON knowledge base, answering in the selected language, with emergency
  safety overrides. No LLM, no API key, no server.
- **Videos only show when you add a link.** Physiotherapy and inspirational
  stories render a video player only if a `videoUrl` / `iframeUrl` is set;
  otherwise there's no empty box (stories fall back to their photo).

---

## Where to edit content (all JSON / simple files)

```
data/
  site.ts                     Org name, contact, helpline, hours, social,
                              BankIslami donation details, Zakat (placeholder),
                              director + physiotherapy doctor (photo & iframe)
  ui.ts                       Navigation & button labels (EN/UR/Roman)
  knowledge.json              Chatbot Q&A (trilingual)
  emergency-guidance.json     Chatbot emergency triggers + guidance (trilingual)
  content/
    home.json                 Hero carousel slides + headlines (trilingual)
    hemophilia.json           What is hemophilia, types, symptoms
    faqs.json                 FAQs
    emergency.json            Emergency steps, warning signs, medication warning
    registration.json         Registration steps + documents
    physiotherapy.json        Importance, benefits, joint protection
    safety.json               Patient education / safety tips
    partners.json             Save One Life, Chughtai Lab, Novo Nordisk / NNHF
    stories.json              Inspirational stories (with optional video link)
```

Every piece of text is an object like:

```json
{ "en": "English", "ur": "اردو", "roman": "Roman Urdu" }
```

Add a new chatbot answer, FAQ, story or partner by appending to the relevant
JSON file — no code changes needed.

---

## Verified organisation data (already filled in)

- **Name:** Hemophilia Patients Welfare Society (HPWS)
- **Donations (BankIslami):** Account title *Hemophilia Patients Welfare Society*,
  A/C `205300005150201`, IBAN `PK39BKIP0205300005150201`
- **Helpline:** 0311 1333031 — **Monday–Saturday, 9:00 AM – 5:00 PM**
- **Address:** Inside Chughtai Lab, Old Building, 10 Jail Rd, Gulberg V, Lahore
- **Facebook:** https://www.facebook.com/hpws.org.pk

### Still to add (clearly marked placeholders in `data/site.ts`)

- Zakat account details (kept separate from general donations)
- Public email address
- Director's message text + photo (`leadership`)
- Physiotherapy doctor photo and video embed URL (`physiotherapyDoctor.iframeUrl`)
- Real patient story text, photos and video links (`content/stories.json`)

> Notes on judgement calls: the helpline is shown as **Mon–Sat 9–5** (not
> "24/7") because that matches the hours provided — only publish 24/7 once
> round-the-clock, on-call availability is confirmed. We also do **not** publish
> any individual's private medical information; the director's section is a
> neutral, editable message.

---

## Pages

Home · About · Director's Message · Hemophilia (what is / types / symptoms /
FAQs) · Emergency Help · Patient Registration (+ appointment form) ·
Physiotherapy (doctor + video embed) · Patient Education · Inspirational
Stories (+ detail pages with video) · Partners (+ detail pages) ·
Donations & Zakat · Contact · Privacy · Terms.

---

## Adding media

- **Hero / story / partner images:** currently royalty-free Unsplash URLs via
  plain `<img>` tags. Replace with the organisation's own approved photos.
- **Physiotherapy / story videos:** paste a YouTube or Vimeo link — the site
  converts it to an embeddable player automatically (`lib/video.ts`).
- **Director & doctor photos:** drop files in `public/` and set the path in
  `data/site.ts`.

---

## Tech

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · framer-motion ·
lucide-react. No LangChain, no vector DB, no LLM, no backend.

## Accessibility & SEO

Semantic landmarks, skip link, focus-visible styles, labelled forms, RTL
support for Urdu, per-page metadata and a sitemap. Set `NEXT_PUBLIC_SITE_URL`
to your domain before deploying (used by the sitemap).
