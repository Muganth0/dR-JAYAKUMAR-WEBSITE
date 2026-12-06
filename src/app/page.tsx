import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  Sprout,
  HeartHandshake,
  Clock,
  Quote,
} from "lucide-react";
import { HomeHeroShell } from "@/components/home/HomeHeroShell";
import {
  BotanicalReveal,
  ContactActionGroup,
  SectionHeading,
  VerificationFlag,
} from "@/components/ui/MotionPrimitives";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { CLINIC_INFO } from "@/content/clinic";
import { TREATMENT_CATEGORIES } from "@/content/treatments";
import { BOTANICAL_PLANTS } from "@/content/plants";
import { THERAPIES } from "@/content/therapies";
import { PATIENT_EXPERIENCES } from "@/content/testimonials";
import { FAQS } from "@/content/faqs";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home",
  description: CLINIC_INFO.heroSubheadline,
  path: "/",
});

export default function HomePage() {
  const featuredPlants = BOTANICAL_PLANTS.slice(0, 4);
  const previewFaqs = FAQS.slice(0, 3);

  return (
    <>
      <HomeHeroShell />

      {/* Official Clinic Identity Banner Showcase */}
      <section className="border-b border-herbal-gold/30 bg-[#071821] py-6 sm:py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[1024/299] w-full overflow-hidden rounded-2xl border border-herbal-gold/40 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.75)]">
            <Image
              src={CLINIC_INFO.practitioner.bannerSrc}
              alt="Dr. D. Jayakumar — Traditional Bone & Joint Care | Siddha, Ayurvedic, Herbal Treatment"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 1. Clinic Introduction & Core Philosophy */}
      <section className="botanical-grain relative overflow-hidden bg-warm-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <BotanicalReveal className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-herbal-gold/40 bg-deep-botanical shadow-[0_24px_60px_-28px_rgba(18,61,42,0.45)]">
                <Image
                  src="/images/clinic/sanctuary.jpg"
                  alt="Traditional Siddha apothecary sanctuary with earthen vessels and medicinal herbs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-botanical/70 via-transparent to-transparent" />
                <div className="absolute right-6 bottom-5 left-6 flex items-center justify-between text-xs text-warm-ivory">
                  <span className="uppercase tracking-[0.2em] text-herbal-gold">
                    N.M. Road, Avadi · Est. 1995
                  </span>
                  <span>Traditional Apothecary</span>
                </div>
              </div>
            </BotanicalReveal>

            <BotanicalReveal delay={0.12} className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="Clinic Philosophy"
                title="Three Decades of Nature-Led Traditional Healthcare"
              />

              <blockquote className="rounded-2xl border-l-2 border-herbal-gold bg-white/75 p-6 font-serif text-xl italic leading-relaxed text-forest-green shadow-sm sm:text-2xl">
                “{CLINIC_INFO.corePhilosophy}”
              </blockquote>

              <p className="text-base leading-relaxed text-ink-muted">
                {CLINIC_INFO.aboutDirection}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-forest-green px-6 py-3 text-sm font-semibold text-warm-ivory transition-colors hover:bg-deep-botanical"
                >
                  <span>Learn More About the Clinic</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-semibold text-earth-brown underline decoration-herbal-gold underline-offset-4 hover:text-forest-green"
                >
                  Visit Avadi Location
                </Link>
              </div>
            </BotanicalReveal>
          </div>
        </div>
      </section>

      {/* 2. Trust Highlights */}
      <section className="border-y border-herbal-gold/25 bg-soft-sage/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Clock,
                title: "Serving Since 1995",
                body: "Over three decades of traditional community care in Avadi, Chennai.",
              },
              {
                icon: Leaf,
                title: "Siddha, Ayurveda & Naturopathy",
                body: "Holistic healthcare principles tailored thoughtfully to the individual.",
              },
              {
                icon: Sprout,
                title: "Nature's Pharmacy",
                body: "Classical botanical preparations including Chooranam, Legiyam, and Thylam.",
              },
              {
                icon: HeartHandshake,
                title: "Calm & Direct Access",
                body: "Clear informational guidance with direct phone, WhatsApp, and directions.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <BotanicalReveal
                  key={item.title}
                  delay={idx * 0.07}
                  className="rounded-3xl border border-forest-green/15 bg-white/85 p-6 shadow-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-green text-herbal-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-green">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                </BotanicalReveal>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <VerificationFlag
              label="Clinic Verification Note"
              detail={`${CLINIC_INFO.ratingsReference.summary} — ${CLINIC_INFO.ratingsReference.statusNote}`}
            />
          </div>
        </div>
      </section>

      {/* 3. Treatment Previews */}
      <section className="bg-warm-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Areas of Care"
              title="Four Pillars of Traditional Care"
              description="Explore the clinic's core treatment domains across musculoskeletal support, ENT & respiratory wellness, external therapies, and internal traditional medicine."
            />
            <Link
              href="/treatments"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-forest-green/25 px-5 py-2.5 text-sm font-semibold text-forest-green transition-colors hover:bg-forest-green hover:text-warm-ivory"
            >
              <span>All Treatments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TREATMENT_CATEGORIES.map((category, idx) => (
              <BotanicalReveal
                key={category.slug}
                delay={idx * 0.08}
                className="group flex flex-col overflow-hidden rounded-3xl border border-forest-green/15 bg-white/85 shadow-[0_18px_42px_-28px_rgba(18,61,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-herbal-gold"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-deep-botanical">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-botanical/80 via-deep-botanical/15 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-herbal-gold/45 bg-deep-botanical/85 px-3.5 py-1 text-xs font-semibold tracking-widest text-herbal-gold">
                    CATEGORY {category.code}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-semibold text-forest-green sm:text-3xl">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {category.overview}
                  </p>
                  <ul className="mt-4 flex-1 space-y-2 border-t border-forest-green/10 pt-4 text-sm text-ink-forest">
                    {category.focusAreas.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-herbal-gold"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/treatments/${category.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-green group-hover:text-earth-brown"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </BotanicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nature's Pharmacy Preview */}
      <section className="relative overflow-hidden bg-deep-botanical py-20 text-warm-ivory sm:py-28">
        <div
          className="pointer-events-none absolute inset-0 vein-pattern opacity-35"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              theme="dark"
              eyebrow="Nature's Pharmacy"
              title="A Living Botanical Directory"
              description="Discover leaves, roots, flowers, seeds, bark, and fruits valued across Siddha heritage. Strictly educational and pending practitioner reference review."
            />
            <Link
              href="/natures-pharmacy"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-herbal-gold px-6 py-3 text-sm font-semibold text-deep-botanical transition-colors hover:bg-[#e5ca8c]"
            >
              <span>Explore Nature&apos;s Pharmacy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPlants.map((plant, idx) => (
              <BotanicalReveal
                key={plant.slug}
                delay={idx * 0.08}
                className="group flex flex-col overflow-hidden rounded-3xl border border-herbal-gold/25 bg-forest-green/60 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-herbal-gold/70"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={plant.image}
                    alt={plant.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-botanical/85 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-deep-botanical/80 px-3 py-1 text-[11px] font-medium text-herbal-gold">
                    {plant.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-herbal-gold">
                    {plant.tamilName}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-warm-ivory">
                    {plant.commonName}
                  </h3>
                  <p className="text-xs italic text-soft-sage/75">
                    {plant.botanicalName}
                  </p>
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-soft-sage/85">
                    {plant.traditionalContext}
                  </p>
                  <Link
                    href={`/natures-pharmacy/${plant.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-herbal-gold"
                  >
                    <span>Read Botanical Notes</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </BotanicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Therapies Preview */}
      <section className="bg-warm-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="External Therapies"
              title="Thokkanam, Vethu & Rehabilitation Support"
              description="Classical external Siddha therapies crafted to support physical comfort, muscular release, and respiratory ease."
            />
            <Link
              href="/therapies"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-forest-green/25 px-5 py-2.5 text-sm font-semibold text-forest-green transition-colors hover:bg-forest-green hover:text-warm-ivory"
            >
              <span>Explore All Therapies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {THERAPIES.map((therapy, idx) => (
              <BotanicalReveal
                key={therapy.id}
                delay={idx * 0.08}
                className="flex flex-col overflow-hidden rounded-3xl border border-forest-green/15 bg-white/85 shadow-sm"
              >
                <div className="relative aspect-[16/10] bg-deep-botanical">
                  <Image
                    src={therapy.image}
                    alt={therapy.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-earth-brown">
                    {therapy.tamilContext}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-green">
                    {therapy.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {therapy.description}
                  </p>
                  <Link
                    href={`/therapies#${therapy.id}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest-green hover:text-earth-brown"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </BotanicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Patient Experiences Preview */}
      <section className="border-y border-forest-green/10 bg-soft-sage/45 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Patient Experiences"
              title="Shared Visits & Care Reflections"
              description="Individual experiences recorded from the clinic reference document—presented transparently with consent verification notices."
            />
            <Link
              href="/patient-experiences"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-forest-green underline decoration-herbal-gold underline-offset-4"
            >
              <span>View Integrity & Experience Notes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PATIENT_EXPERIENCES.map((exp, idx) => (
              <BotanicalReveal
                key={exp.id}
                delay={idx * 0.08}
                className="flex flex-col justify-between rounded-3xl border border-forest-green/15 bg-white/90 p-6 shadow-sm"
              >
                <div>
                  <Quote
                    className="h-6 w-6 text-herbal-gold"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-herbal-green">
                    {exp.concernArea}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {exp.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-forest-green/10 pt-4">
                  <p className="font-serif text-lg font-semibold text-forest-green">
                    {exp.personLabel}
                  </p>
                  <p className="mt-1 text-[11px] text-earth-brown">
                    {exp.verificationStatus}
                  </p>
                </div>
              </BotanicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs Preview */}
      <section className="bg-warm-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionHeading
              align="center"
              eyebrow="Visitor Guidance"
              title="Frequently Asked Questions"
              description="Helpful details on location, hours, documents to bring, and direct clinic contact."
            />
          </div>

          <div className="mt-10">
            <FaqAccordion items={previewFaqs} />
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 rounded-full border border-forest-green/25 px-6 py-3 text-sm font-semibold text-forest-green transition-colors hover:bg-forest-green hover:text-warm-ivory"
            >
              <span>Read All FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Contact Sanctuary CTA */}
      <section className="relative overflow-hidden bg-deep-botanical py-20 text-warm-ivory">
        <div
          className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-herbal-gold/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            align="center"
            eyebrow="Visit or Reach Out"
            title="Connect Directly with the Clinic"
            description={`${CLINIC_INFO.contact.fullAddress}. Landmarks: ${CLINIC_INFO.contact.landmarks.join(", ")}.`}
          />

          <div className="mt-8 flex justify-center">
            <ContactActionGroup variant="dark" />
          </div>

          <p className="mt-6 text-xs text-soft-sage/80">
            {CLINIC_INFO.hours.weekdays} · {CLINIC_INFO.hours.sunday}
          </p>
        </div>
      </section>
    </>
  );
}
