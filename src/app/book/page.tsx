import React from "react";
import { Clock, Phone, ShieldCheck } from "lucide-react";
import { PageHeroBanner } from "@/components/ui/MotionPrimitives";
import { CLINIC_INFO } from "@/content/clinic";
import { createPageMetadata } from "@/lib/seo";
import { bookingOpen } from "@/lib/bookingStore";
import { BookingForm } from "./BookingForm";
import { requestableDates } from "./dates";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: "Book an Appointment",
  description:
    "Request a consultation token at Maadurai Siddha Maruthuva Nilayam, Avadi. Choose a day and session; the clinic calls you to confirm.",
  path: "/book",
});

export default function BookPage() {
  const open = bookingOpen();
  return (
    <>
      <PageHeroBanner
        eyebrow="Avadi, Chennai – 600054"
        title="Book an Appointment"
        subtitle="Send a request for a consultation token. The clinic will call you to confirm the day and time."
        breadcrumb="Book an Appointment"
      />

      <section className="botanical-grain bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            {open ? (
              <BookingForm dates={requestableDates()} />
            ) : (
              <div className="border border-forest-green/15 bg-white/90 p-7 shadow-sm">
                <h2 className="font-serif text-3xl font-semibold text-forest-green">Online requests open soon</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  For now, please call the clinic to book your token.
                </p>
                <a
                  href={CLINIC_INFO.contact.primaryPhoneHref}
                  className="mt-6 inline-flex items-center gap-2 bg-herbal-gold px-5 py-3 text-sm font-semibold uppercase tracking-wider text-deep-botanical"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{CLINIC_INFO.contact.primaryPhoneDisplay}</span>
                </a>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="border border-forest-green/15 bg-white/90 p-7 shadow-sm">
              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-herbal-gold" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-herbal-green">How it works</h2>
                  <ol className="mt-2 list-decimal space-y-2 pl-5 text-lg leading-relaxed text-ink-forest">
                    <li>Choose a day and morning or evening.</li>
                    <li>The clinic calls you to confirm your token.</li>
                    <li>Come at your token time. Pay at the front desk.</li>
                  </ol>
                  <p className="mt-3 text-base text-ink-muted">The clinic is closed on Sundays. For anything urgent, please call.</p>
                </div>
              </div>
            </div>

            <div className="border border-forest-green/15 bg-soft-sage/45 p-7">
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-forest-green" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-herbal-green">Your details</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    We ask only for a name, mobile number and the day you prefer. The request is passed to the
                    clinic&apos;s own computer and then deleted from this website. Details not collected within 14 days
                    are deleted automatically. They are used only to arrange your visit.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
