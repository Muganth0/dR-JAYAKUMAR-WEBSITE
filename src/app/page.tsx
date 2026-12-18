import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MapPin } from "lucide-react";
import { HomeHeroShell } from "@/components/home/HomeHeroShell";
import {
  BotanicalReveal,
  ContactActionGroup,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { ConceptualMobilityPlate } from "@/components/ui/ConceptualMobilityPlate";
import { CategoryPhoto } from "@/components/botanical/CategoryPhoto";
import { ScrollColorText } from "@/components/motion/ScrollColorText";
import { ImpactBand, type ImpactFigure } from "@/components/motion/ImpactBand";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { HorizontalRail } from "@/components/motion/HorizontalRail";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { PlantCard } from "@/components/botanical/PlantCard";
import { CLINIC_INFO } from "@/content/clinic";
import { TREATMENT_CATEGORIES } from "@/content/treatments";
import {
  BOTANICAL_CATEGORIES,
  BOTANICAL_CATEGORY_NOTES,
  getPublicPlants,
} from "@/content/plants";
import { THERAPIES } from "@/content/therapies";
import { getPublishedExperiences } from "@/content/testimonials";
import { ExperienceStrip } from "@/components/motion/ExperienceStrip";
import { FAQS } from "@/content/faqs";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home",
  description: CLINIC_INFO.heroSubheadline,
  path: "/",
});

export default function HomePage() {
  const plants = getPublicPlants();
  const experiences = getPublishedExperiences();
  const previewFaqs = FAQS.slice(0, 4);
  const yearsServing = new Date().getFullYear() - CLINIC_INFO.establishedYear;

  // Every figure below is derived from supplied clinic identity or the
  // site's own published structure. No ratings, patient counts or outcomes.
  const impactFigures: ImpactFigure[] = [
    {
      value: yearsServing,
      label: "Years in Avadi",
      basis: `Established ${CLINIC_INFO.establishedYear} on N.M. Road`,
    },
    {
      value: 3,
      label: "Traditional systems",
      basis: "Siddha · Ayurveda · Naturopathy",
    },
    {
      value: TREATMENT_CATEGORIES.length,
      label: "Areas of care",
      basis: "Bone & joint · ENT · External therapies · Internal medicine",
    },
    {
      value: 2,
      label: "Classical external therapies",
      basis: "Thokkanam · Vethu",
    },
  ];

  return (
    <>
      <HomeHeroShell />

      {/* 1 · Philosophy — progressive editorial statement */}
      <section
        id="philosophy"
        aria-labelledby="philosophy-heading"
        className="botanical-grain relative bg-warm-ivory py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h2 id="philosophy-heading" className="eyebrow flex items-center gap-3 text-herbal-green">
                <span className="inline-block h-px w-8 bg-herbal-gold" aria-hidden="true" />
                Clinic philosophy
              </h2>
            </div>
            <div className="lg:col-span-9">
              <ScrollColorText
                text={CLINIC_INFO.corePhilosophy}
                className="font-serif text-statement font-normal tracking-[-0.01em]"
                fromColor="rgba(18, 61, 42, 0.3)"
                toColor="#123D2A"
              />
            </div>
          </div>

          <div className="mt-20 grid items-end gap-12 lg:grid-cols-12">
            <ImageReveal className="relative aspect-[16/10] overflow-hidden bg-deep-botanical lg:col-span-7">
              <Image
                src="/images/clinic/sanctuary.jpg"
                alt="Traditional apothecary room with earthen jars, amber bottles and dried roots on a linen-covered table"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </ImageReveal>
            <BotanicalReveal className="space-y-6 lg:col-span-5">
              <p className="text-lg leading-relaxed text-ink-muted">
                {CLINIC_INFO.aboutDirection}
              </p>
              <div className="relative aspect-[1024/299] w-full overflow-hidden bg-[#071821]">
                <Image
                  src={CLINIC_INFO.practitioner.bannerSrc}
                  alt="Dr. D. Jayakumar — Traditional Bone & Joint Care. Siddha, Ayurvedic, Herbal Treatment."
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain"
                />
              </div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 border-b border-herbal-gold pb-1 text-sm font-semibold text-forest-green hover:text-earth-brown"
              >
                <span>About the clinic</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </BotanicalReveal>
          </div>
        </div>
      </section>

      {/* 2 · Impact band — verified identity figures only */}
      <section aria-labelledby="impact-heading" className="relative bg-deep-botanical py-20 text-warm-ivory sm:py-24">
        <div className="pointer-events-none absolute inset-0 vein-pattern opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="impact-heading" className="eyebrow mb-10 flex items-center gap-3 text-herbal-gold">
            <span className="inline-block h-px w-8 bg-herbal-gold" aria-hidden="true" />
            Rooted in Avadi
          </h2>
          <ImpactBand figures={impactFigures} />
        </div>
      </section>

      {/* 3 · Areas of care — pinned horizontal rail */}
      <section aria-labelledby="care-heading" className="bg-paper py-20 sm:py-24 lg:py-0">
        <HorizontalRail
          label="Areas of care gallery"
          pinOnDesktop
          header={
            <SectionHeading
              id="care-heading"
              eyebrow="Areas of care"
              title="Four pillars of traditional care"
              description="Supportive Siddha, Ayurvedic and naturopathic approaches, offered after individual in-person assessment. No outcome is guaranteed, and emergencies always need hospital care."
            />
          }
        >
          {TREATMENT_CATEGORIES.map((category, idx) => (
            <Link
              key={category.slug}
              href={`/treatments/${category.slug}`}
              className="group block w-[82vw] max-w-[560px] sm:w-[60vw] lg:w-[520px]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-deep-botanical">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 60vw, 520px"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-baseline gap-5 border-t border-forest-green/15 pt-5">
                <span className="font-serif text-sm italic text-earth-brown">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-3xl font-medium leading-tight text-forest-green">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{category.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest-green group-hover:text-earth-brown">
                    Read more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </HorizontalRail>
      </section>

      {/* 4 · Therapies — image-led editorial rows */}
      <section aria-labelledby="therapies-heading" className="bg-warm-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="therapies-heading"
            eyebrow="External therapies"
            title="Classical Siddha therapies, given with care"
            description="Each therapy is chosen only after the practitioner has assessed the individual. They are supportive care and do not replace emergency or surgical treatment."
          />

          <div className="mt-16 space-y-24 sm:space-y-32">
            {THERAPIES.map((therapy, idx) => {
              const flip = idx % 2 === 1;
              return (
                <article key={therapy.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  <ImageReveal
                    direction={flip ? "right" : "left"}
                    className={`relative aspect-[4/3] overflow-hidden bg-deep-botanical lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
                  >
                    {therapy.image ? (
                      <Image
                        src={therapy.image}
                        alt={therapy.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                    ) : (
                      <ConceptualMobilityPlate />
                    )}
                  </ImageReveal>
                  <BotanicalReveal className="lg:col-span-5">
                    <p className="font-serif text-lg italic text-earth-brown">{therapy.tamilContext}</p>
                    <h3 className="mt-3 font-serif text-headline font-medium text-forest-green">{therapy.name}</h3>
                    <p className="mt-5 text-base leading-relaxed text-ink-muted">{therapy.description}</p>
                    <Link
                      href={`/therapies#${therapy.id}`}
                      className="group mt-7 inline-flex items-center gap-2 border-b border-herbal-gold pb-1 text-sm font-semibold text-forest-green hover:text-earth-brown"
                    >
                      <span>About {therapy.name.split(" ")[0]}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </BotanicalReveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5 · Nature's Pharmacy — swipeable botanical rail */}
      <section aria-labelledby="pharmacy-heading" className="relative bg-deep-botanical py-24 text-warm-ivory sm:py-28">
        <div className="pointer-events-none absolute inset-0 vein-pattern opacity-30" aria-hidden="true" />
        <HorizontalRail
          label="Nature's Pharmacy gallery"
          theme="dark"
          className="relative"
          header={
            <SectionHeading
              id="pharmacy-heading"
              theme="dark"
              eyebrow="Nature's Pharmacy"
              title="Leaves, roots, flowers, seeds, bark and fruits"
              description={
                plants.length > 0
                  ? "An educational botanical directory, reviewed by the practitioner. Not a guide to self-treatment."
                  : "Individual plant profiles are being reviewed by the practitioner and will appear here once approved. Meanwhile, explore the six plant parts traditional Siddha texts describe."
              }
            />
          }
        >
          {plants.length > 0
            ? plants.map((plant) => <PlantCard key={plant.slug} plant={plant} />)
            : BOTANICAL_CATEGORIES.map((cat) => (
                <div key={cat} className="w-[72vw] max-w-[340px] sm:w-[300px]">
                  <CategoryPhoto category={cat} />
                  <h3 className="mt-5 font-serif text-2xl text-warm-ivory">{cat}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-soft-sage/80">{BOTANICAL_CATEGORY_NOTES[cat]}</p>
                </div>
              ))}
        </HorizontalRail>
        <div className="relative mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/natures-pharmacy"
              className="group inline-flex items-center gap-2 border-b border-herbal-gold pb-1 text-sm font-semibold text-herbal-gold hover:text-champagne"
            >
              <span>Visit Nature&apos;s Pharmacy</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-b border-soft-sage/40 pb-1 text-sm font-medium text-soft-sage hover:border-herbal-gold hover:text-herbal-gold"
            >
              Ask the clinic about a plant
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6 · Patient experiences — rendered only when consented entries exist */}
      {experiences.length > 0 && (
        <section aria-labelledby="experience-heading" className="bg-paper py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 id="experience-heading" className="eyebrow text-herbal-green">
                Patient experiences
              </h2>
              <p className="mt-3 text-sm text-ink-muted">Shared with the patients&apos; permission, in their own words.</p>
            </div>
            <div className="mt-10">
              <ExperienceStrip experiences={experiences} />
            </div>
            <div className="text-center">
              <Link href="/patient-experiences" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-green underline decoration-herbal-gold underline-offset-4">
                More experiences
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 7 · Visitor questions */}
      <section aria-labelledby="faq-heading" className="botanical-grain bg-warm-ivory py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <SectionHeading
              id="faq-heading"
              eyebrow="Before you visit"
              title="Visitor questions"
              description="Location, timings, what to bring and how to reach the clinic."
            />
            <Link
              href="/faq"
              className="group mt-8 inline-flex items-center gap-2 border-b border-herbal-gold pb-1 text-sm font-semibold text-forest-green hover:text-earth-brown"
            >
              <span>All questions</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={previewFaqs} />
          </div>
        </div>
      </section>

      {/* 8 · Visit — landscape band */}
      <section aria-labelledby="visit-heading" className="relative isolate overflow-hidden bg-deep-botanical text-warm-ivory">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/clinic/hero-canopy.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-botanical/70 via-deep-botanical/80 to-deep-botanical" />
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="eyebrow text-herbal-gold">Visit the clinic</p>
            <h2 id="visit-heading" className="mt-4 font-serif text-headline font-medium">
              N.M. Road, Avadi — <span className="italic text-champagne">since 1995.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-soft-sage/85">
              There is no online booking. Call or message the clinic directly, or
              use Google Maps directions to visit in person.
            </p>
            <div className="mt-9">
              <ContactActionGroup variant="dark" />
            </div>
          </div>
          <dl className="space-y-7 border-t border-herbal-gold/25 pt-8 text-sm lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <dt className="eyebrow flex items-center gap-2 text-herbal-gold">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Address
              </dt>
              <dd className="mt-2 leading-relaxed text-soft-sage/90">{CLINIC_INFO.contact.fullAddress}</dd>
              <dd className="mt-1 text-soft-sage/65">Landmarks: {CLINIC_INFO.contact.landmarks.join(" · ")}</dd>
            </div>
            <div>
              <dt className="eyebrow flex items-center gap-2 text-herbal-gold">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Timings
              </dt>
              <dd className="mt-2 text-soft-sage/90">{CLINIC_INFO.hours.weekdays}</dd>
              <dd className="text-soft-sage/90">{CLINIC_INFO.hours.sunday}</dd>
              {!CLINIC_INFO.hours.verified && (
                <dd className="mt-1 text-soft-sage/65">{CLINIC_INFO.hours.publicNote}</dd>
              )}
            </div>
            <div>
              <dt className="eyebrow text-herbal-gold">Contact</dt>
              <dd className="mt-2">
                <a href={CLINIC_INFO.contact.primaryPhoneHref} className="font-serif text-3xl text-warm-ivory hover:text-herbal-gold">
                  {CLINIC_INFO.contact.primaryPhoneDisplay}
                </a>
              </dd>
              <dd className="mt-3">
                <Link href="/contact" className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-herbal-gold hover:text-champagne">
                  Map & full details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

