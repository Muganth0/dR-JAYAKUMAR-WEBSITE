# Maadurai Siddha Maruthuva Nilayam — Official Informational Website

> *"Rooted in Nature. Guided by Knowledge. Dedicated to Care."*

An editorial, responsive informational website for **Maadurai Siddha Maruthuva Nilayam** (Avadi, Chennai — Established 1995), built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Framer Motion**.

---

## Scope & Strict Exclusions

This website is **strictly informational**. Per clinic specification:

- **No online appointment booking**, booking buttons, calendars, time-slot pickers, patient registration forms, booking APIs, or patient databases exist anywhere.
- Direct contact actions are restricted exclusively to **Call Clinic** (`tel:+919841676567`), **WhatsApp Us** (`https://wa.me/919841676567` without prefilled health data), and **Get Directions** (Google Maps query URL).
- Unverified clinic details (practitioner initials/credentials, secondary phone line `+91 87545 05060`, daily/Sunday hours confirmation, rating/review figures, testimonial permissions, botanical pharmacopoeia references, and exact map pin placement) are clearly flagged for clinic approval prior to launch.

---

## Pages & Routes Implemented

- `/` — Home (7-scene Seed-to-Tree GSAP opening + Hero, Philosophy, Trust Highlights, Treatments preview, Nature's Pharmacy preview, Therapies preview, Patient Experiences preview, FAQs preview, Contact CTA)
- `/about` — Clinic heritage since 1995, philosophy, Dr. Jayakumar profile, medical systems, and pre-launch Verification Checklist
- `/treatments` & `/treatments/[slug]` — Four supplied care categories (Bone, Joint & Musculoskeletal Care; ENT & Respiratory Wellness; External Therapies & Physiotherapy Support; Siddha & Naturopathy Internal Medicine)
- `/natures-pharmacy` & `/natures-pharmacy/[slug]` — Searchable, category-filterable educational botanical directory (Leaves, Roots, Flowers, Seeds, Bark, Fruits)
- `/therapies` — Thokkanam, Vethu, and integrated pain-management & rehabilitation support
- `/patient-experiences` — Clinic-supplied care reflections with integrity and consent notices
- `/faq` — Accessible visitor FAQs accordion
- `/contact` — Full Avadi address, landmarks, verified primary phone, WhatsApp, consultation hours, and Google Maps view
- `/sitemap.xml` & `/robots.txt` — SEO metadata routes

---

## Tech Stack & Project Structure

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`src/app/globals.css`)
- **Typography:** `Cormorant Garamond` (headings) + `Inter` (body) via `next/font/google`
- **Animations:** GSAP (`SeedToTreeIntro.tsx`) + Framer Motion (`MotionPrimitives.tsx`, `PharmacyExplorer.tsx`, `FaqAccordion.tsx`)
- **Icons:** `lucide-react`

```text
src/
├── app/                   # App Router pages, metadata, sitemap, robots
├── components/            # Layout, intro, botanical, FAQ, contact & UI primitives
├── content/               # Typed clinic, treatments, plants, therapies, testimonials & FAQ data
└── lib/                   # SEO & structured data helpers
public/images/             # Bespoke botanical & clinic sanctuary imagery
```

---

## Local Development & Production Build

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npm run dev
   ```

3. **Lint & Production Build**

   ```bash
   npm run lint
   npm run build
   npm start
   ```

---

## Deployment Notes

- Set optional `NEXT_PUBLIC_SITE_URL` in your hosting environment (e.g. Vercel or Node host) to your canonical production domain for Open Graph, canonical links, `sitemap.xml`, and `robots.txt`.
- No database or secret environment variables are required.
- Before going live, review all items listed under `/about` (**Clinic Verification Checklist**) with clinic leadership.
