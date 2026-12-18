# Maadurai Siddha Maruthuva Nilayam — Official Informational Website

> *"Rooted in Nature. Guided by Knowledge. Dedicated to Care."*

An editorial, responsive informational website for **Maadurai Siddha Maruthuva Nilayam** (Avadi, Chennai — Established 1995), built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Framer Motion**.

---

## Scope & Strict Exclusions

This website is **strictly informational**. Per clinic specification:

- **Visit requests only, no instant booking.** `/book` takes a name, mobile number, preferred day and session. The clinic calls back to confirm a token. No health details are asked for. Requests are deleted from the website once the clinic's own computer collects them, or after 14 days.
- Other contact actions are **Call Clinic** (`tel:+919841676567`), **WhatsApp Us** (`https://wa.me/919841676567` without prefilled health data), and **Get Directions** (Google Maps query URL).
- Unverified clinic details (practitioner initials/credentials, secondary phone line `+91 87545 05060`, daily/Sunday hours confirmation, rating/review figures, testimonial permissions, botanical pharmacopoeia references, and exact map pin placement) are clearly flagged for clinic approval prior to launch.

---

## Pages & Routes Implemented

- `/` — Home (7-scene Seed-to-Tree GSAP opening + Hero, Philosophy, Trust Highlights, Treatments preview, Nature's Pharmacy preview, Therapies preview, Patient Experiences preview, FAQs preview, Contact CTA)
- `/about` — Clinic heritage since 1995, philosophy, Dr. Jayakumar profile, and medical systems
- `/treatments` & `/treatments/[slug]` — Four supplied care categories (Bone, Joint & Musculoskeletal Care; ENT & Respiratory Wellness; External Therapies & Physiotherapy Support; Siddha & Naturopathy Internal Medicine)
- `/natures-pharmacy` & `/natures-pharmacy/[slug]` — Educational botanical directory; only Published entries are listed or generated (all 8 are currently under practitioner review)
- `/therapies` — Thokkanam, Vethu, and integrated pain-management & rehabilitation support
- `/patient-experiences` — Consent-first publishing policy; shows only Published, consented experiences (none yet, so the page is `noindex`)
- `/faq` — Accessible visitor FAQs accordion
- `/book` — Book a Visit: send a visit request (see Visit requests below)
- `/contact` — Full Avadi address, landmarks, verified primary phone, WhatsApp, consultation hours, and Google Maps view
- `/sitemap.xml` & `/robots.txt` — SEO metadata routes

---

## Tech Stack & Project Structure

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`src/app/globals.css`)
- **Typography:** `Cormorant Garamond` (headings) + `Inter` (body) via `next/font/google`
- **Animations:** GSAP + ScrollTrigger (`SeedToTreeIntro.tsx`, cinematic hero, `components/motion/` scroll text and pinned horizontal rail) and Framer Motion (reveals, count-up, accordion). All motion respects `prefers-reduced-motion`.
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

- Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.in`) in the production environment. Without it the site is deliberately `noindex`, `robots.txt` disallows crawling and the sitemap is empty; no placeholder domain is ever emitted.
- Visit requests need two environment variables (Production only):
  - `DATABASE_URL`: a Postgres database, for example Neon from the Vercel Marketplace. Without it, `/book` shows "Online requests open soon" and asks people to call.
  - `CLINIC_SYNC_TOKEN`: a long random secret (at least 32 characters), the same one set on the clinic PC. Only the clinic PC, holding this secret, can read requests at `/api/clinic/requests`.

### Visit requests

1. A patient sends a request on `/book`. It is checked on the server: a 10-digit Indian mobile number, a day from tomorrow to 14 days ahead (no Sundays), a spam trap field, and limits of 3 per number a day and 5 per sender an hour.
2. The clinic's main PC fetches new requests about once a minute (GET `/api/clinic/requests` with `Authorization: Bearer <CLINIC_SYNC_TOKEN>`), saves them, then confirms (POST `{"done": [ids]}`), and the website deletes them.
3. The front desk calls the patient and books a token in the clinic system.

The website never connects to the clinic. The clinic PC only makes outgoing HTTPS requests to the website.
- Before going live, work through [`CLINIC_VERIFICATION.md`](CLINIC_VERIFICATION.md) with clinic leadership. It also explains how to publish botanical entries and patient experiences (both use explicit publication statuses; only `Published` content is public).
