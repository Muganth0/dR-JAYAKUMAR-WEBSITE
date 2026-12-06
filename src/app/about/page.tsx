import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import {
  BotanicalReveal,
  ContactActionGroup,
  PageHeroBanner,
  SectionHeading,
  VerificationFlag,
} from "@/components/ui/MotionPrimitives";
import { CLINIC_INFO } from "@/content/clinic";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Established in 1995 on N.M. Road, Avadi, Maadurai Siddha Maruthuva Nilayam is led by Dr. Jayakumar, integrating Siddha, Ayurveda, and naturopathic guidance.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Established 1995 · Avadi, Chennai"
        title="Rooted in Traditional Wisdom & Individualized Care"
        subtitle={CLINIC_INFO.aboutDirection}
        breadcrumb="About Us"
      />

      {/* Clinic History & Philosophy */}
      <section className="bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <BotanicalReveal className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-herbal-gold/40 bg-deep-botanical shadow-xl">
                <Image
                  src="/images/clinic/sanctuary.jpg"
                  alt="Maadurai Siddha Maruthuva Nilayam apothecary and consultation environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </BotanicalReveal>

            <BotanicalReveal delay={0.1} className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="Our Heritage"
                title="Serving Avadi Since 1995"
              />
              <p className="text-base leading-relaxed text-ink-muted">
                {CLINIC_INFO.aboutDirection}
              </p>
              <blockquote className="rounded-2xl border-l-2 border-herbal-gold bg-white/80 p-6 font-serif text-xl italic leading-relaxed text-forest-green">
                “{CLINIC_INFO.corePhilosophy}”
              </blockquote>
            </BotanicalReveal>
          </div>
        </div>
      </section>

      {/* Lead Practitioner & Medical Systems */}
      <section className="border-y border-forest-green/10 bg-soft-sage/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {/* Official Doctor Banner */}
          <BotanicalReveal className="overflow-hidden rounded-3xl border border-herbal-gold/45 bg-[#071821] p-3 shadow-xl sm:p-4">
            <div className="relative aspect-[1024/299] w-full overflow-hidden rounded-2xl">
              <Image
                src={CLINIC_INFO.practitioner.bannerSrc}
                alt="Dr. D. Jayakumar — Traditional Bone & Joint Care | Siddha, Ayurvedic, Herbal Treatment"
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </BotanicalReveal>

          <div className="grid gap-10 lg:grid-cols-12">
            <BotanicalReveal className="rounded-3xl border border-forest-green/15 bg-white/90 p-8 shadow-sm lg:col-span-6">
              <div className="flex items-center gap-4">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-herbal-gold/75 bg-black shadow-md">
                  <Image
                    src={CLINIC_INFO.practitioner.logoSrc}
                    alt="Dr. D. Jayakumar Official Emblem Logo"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-herbal-green">
                    Lead Practitioner
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-forest-green">
                    {CLINIC_INFO.practitioner.name}
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {CLINIC_INFO.practitioner.role}. The clinic emphasizes unhurried
                in-person assessment, traditional lifestyle context, and careful
                guidance suited to each visitor&apos;s constitution.
              </p>

              <div className="mt-6">
                <VerificationFlag
                  label="Credentials Pending Confirmation"
                  detail={CLINIC_INFO.practitioner.credentialsNote}
                />
              </div>
            </BotanicalReveal>

            <BotanicalReveal
              delay={0.1}
              className="rounded-3xl border border-forest-green/15 bg-white/90 p-8 shadow-sm lg:col-span-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-herbal-green">
                Traditional Disciplines
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-forest-green">
                Systems Practiced at the Clinic
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {CLINIC_INFO.specializations.map((system) => (
                  <li
                    key={system}
                    className="flex items-center gap-2.5 rounded-2xl border border-forest-green/10 bg-warm-ivory/65 px-4 py-3 text-sm font-medium text-forest-green"
                  >
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-herbal-gold"
                      aria-hidden="true"
                    />
                    <span>{system}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href="/treatments"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest-green underline decoration-herbal-gold underline-offset-4 hover:text-earth-brown"
                >
                  <span>Explore Treatment Categories</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </BotanicalReveal>
          </div>
        </div>
      </section>

      {/* Pre-Launch Clinic Approval Checklist (Transparent Content Governance) */}
      <section className="bg-warm-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Content Integrity"
            title="Clinic Verification Checklist"
            description="Items marked below are reproduced faithfully from the clinic's source brief and flagged for formal confirmation before final public launch."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {CLINIC_INFO.verificationChecklist.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-earth-brown/20 bg-white/85 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-forest-green">
                    {item.label}
                  </h3>
                  <span className="rounded-full bg-[#FBF8F1] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-earth-brown">
                    Confirm
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-ink-forest">
                  Supplied: {item.suppliedValue}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-deep-botanical p-8 text-warm-ivory sm:p-10">
            <h2 className="font-serif text-3xl font-semibold">
              Connect Directly with the Clinic
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-soft-sage/90">
              {CLINIC_INFO.contact.fullAddress}
            </p>
            <div className="mt-6">
              <ContactActionGroup variant="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
