"use client";

import { useActionState, useEffect, useRef } from "react";
import { CalendarCheck, CheckCircle2, Phone } from "lucide-react";
import { sendVisitRequest, type RequestState } from "./actions";
import { dateLabel } from "./dates";
import { CLINIC_INFO } from "@/content/clinic";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const field =
  "mt-2 min-h-14 w-full border-2 border-forest-green/30 bg-white px-4 py-3.5 text-lg text-ink-forest outline-none transition-colors focus:border-herbal-gold focus:ring-4 focus:ring-herbal-gold/30";
const label = "block text-base font-semibold text-forest-green";
const choice =
  "flex min-h-14 cursor-pointer items-center gap-3 border-2 border-forest-green/25 bg-white px-4 py-3 text-lg text-ink-forest has-[:checked]:border-herbal-gold has-[:checked]:bg-soft-sage/60 has-[:checked]:font-semibold [&_input]:h-5 [&_input]:w-5 [&_input]:accent-forest-green";

export function BookingForm({ dates }: { dates: string[] }) {
  const [state, action, pending] = useActionState<RequestState, FormData>(sendVisitRequest, { status: "idle" });
  const { language } = useLanguage();
  const sentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status === "sent") sentRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state.status]);

  if (state.status === "sent") {
    const ta = language === "ta";
    const when = state.date
      ? ta
        ? ` ${dateLabel(state.date)} ${state.session === "M" ? "காலை" : "மாலை"}`
        : ` for ${dateLabel(state.date)}, ${state.session === "M" ? "morning" : "evening"}`
      : "";
    return (
      <div ref={sentRef} role="status" className="border border-forest-green/20 bg-white/90 p-8 shadow-sm">
        <CheckCircle2 className="h-10 w-10 text-forest-green" aria-hidden="true" />
        <h2 className="mt-4 font-serif text-3xl font-semibold text-forest-green">
          {ta ? "கோரிக்கை அனுப்பப்பட்டது" : "Request sent"}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-forest">
          {ta
            ? `நன்றி${state.name ? `, ${state.name}` : ""}.${when} டோக்கனை உறுதிப்படுத்த மருத்துவமனை உங்களை அழைக்கும்.`
            : `Thank you${state.name ? `, ${state.name}` : ""}. The clinic will call you to confirm your token${when}.`}
        </p>
        <p className="mt-3 text-sm text-ink-muted">
          {ta ? "இது ஒரு கோரிக்கை மட்டுமே; இன்னும் உறுதி செய்யப்பட்ட சந்திப்பு அல்ல." : "This is a request, not a confirmed appointment yet."}
        </p>
        <a
          href={CLINIC_INFO.contact.primaryPhoneHref}
          className="mt-6 inline-flex items-center gap-2 bg-herbal-gold px-5 py-3 text-sm font-semibold uppercase tracking-wider text-deep-botanical"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{ta ? "மருத்துவமனைக்கு அழைக்கவும்" : "Call Clinic"}</span>
        </a>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-7 border border-forest-green/15 bg-white/90 p-5 shadow-sm sm:p-8" noValidate={false}>
      <input type="hidden" name="language" value={language} />
      {/* Spam trap: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Patient name</label>
          <input id="name" name="name" required minLength={2} maxLength={60} autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Mobile number</label>
          <input
            id="phone" name="phone" required inputMode="numeric" autoComplete="tel-national"
            pattern="[0-9 +\-]{10,16}" placeholder="98XXXXXXXX" className={field}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className={label}>Preferred date</label>
          <select id="date" name="date" required defaultValue="" className={field}>
            <option value="" disabled>Choose a date</option>
            {dates.map((d) => (
              <option key={d} value={d}>{dateLabel(d)}</option>
            ))}
          </select>
        </div>
        <fieldset>
          <legend className={label}>Session</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            <label className={choice}><input type="radio" name="session" value="M" required /> <span>Morning</span></label>
            <label className={choice}><input type="radio" name="session" value="E" /> <span>Evening</span></label>
          </div>
        </fieldset>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="doctor" className={label}>Doctor</label>
          <select id="doctor" name="doctor" defaultValue="any" className={field}>
            <option value="any">Any doctor</option>
            <option value="senior">Dr. D. Jayakumar</option>
            <option value="junior">Dr. Udesh Jayakumar</option>
          </select>
        </div>
        <fieldset>
          <legend className={label}>First visit?</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            <label className={choice}><input type="radio" name="visit_type" value="new" required /> <span>First visit</span></label>
            <label className={choice}><input type="radio" name="visit_type" value="returning" /> <span>Visited before</span></label>
          </div>
        </fieldset>
      </div>

      <div>
        <label htmlFor="note" className={label}>Anything the clinic should know (optional)</label>
        <input id="note" name="note" maxLength={200} className={field} />
        <p className="mt-2 text-base text-ink-muted">A few words only. Please do not write medical details here.</p>
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-lg leading-relaxed text-ink-forest">
        <input type="checkbox" name="agree" required className="mt-1 h-6 w-6 shrink-0 accent-forest-green" />
        <span>The clinic may call me on this number about this visit.</span>
      </label>

      {state.status === "error" && (
        <p role="alert" className="border-2 border-earth-brown/50 bg-earth-brown/10 px-4 py-3 text-lg text-earth-brown">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-16 w-full items-center justify-center gap-3 bg-forest-green px-8 py-4 text-xl font-bold text-warm-ivory shadow-lg transition-colors hover:bg-herbal-green disabled:opacity-60"
      >
        <CalendarCheck className="h-6 w-6" aria-hidden="true" />
        {pending ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}
