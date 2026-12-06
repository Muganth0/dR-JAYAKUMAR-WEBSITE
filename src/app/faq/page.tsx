import React from "react";
import {
  ContactActionGroup,
  PageHeroBanner,
} from "@/components/ui/MotionPrimitives";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { FAQS } from "@/content/faqs";
import { CLINIC_INFO } from "@/content/clinic";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "FAQs",
  description:
    "Frequently asked questions about Maadurai Siddha Maruthuva Nilayam in Avadi: clinic address, hours, pharmacy availability, documents to bring, and direct contact.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Visitor Information"
        title="Frequently Asked Questions"
        subtitle="Answers about visiting Maadurai Siddha Maruthuva Nilayam, timings, and what to expect, based on information supplied by the clinic."
        breadcrumb="FAQs"
      />

      <section className="botanical-grain bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={FAQS} headingLevel={2} />

          <div className="bg-deep-botanical p-8 text-warm-ivory sm:p-10">
            <h2 className="font-serif text-3xl font-semibold">
              Need More Details Before Visiting?
            </h2>
            <p className="mt-2 text-sm text-soft-sage/90">
              {CLINIC_INFO.hours.weekdays} · {CLINIC_INFO.hours.sunday}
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
