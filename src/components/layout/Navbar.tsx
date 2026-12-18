"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, MessageCircle, MapPin, CalendarCheck } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, copy, navLabel } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-herbal-gold/20 bg-deep-botanical/92 py-3 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          : "border-b border-white/10 bg-deep-botanical/75 py-4 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-warm-ivory focus-visible:rounded-lg"
        >
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-herbal-gold/65 bg-black shadow-[0_4px_14px_rgba(215,185,120,0.22)] transition-transform duration-300 group-hover:scale-105">
            <Image
              src={CLINIC_INFO.practitioner.logoSrc}
              alt=""
              fill
              sizes="44px"
              className="object-cover"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-lg font-semibold leading-none tracking-wide text-warm-ivory sm:text-xl">
              Maadurai Siddha
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-herbal-gold/90">
              Dr. D. Jayakumar · Est. 1995
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center xl:flex">
          {/* Booking has its own large button beside the menu. */}
          {CLINIC_INFO.navigation.filter((item) => item.href !== "/book").map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative whitespace-nowrap px-2.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 2xl:px-3.5 ${
                  isActive
                    ? "text-herbal-gold"
                    : "text-warm-ivory/85 hover:text-herbal-gold"
                }`}
              >
                {navLabel(item.label)}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-x-2.5 bottom-0.5 -z-10 h-px bg-herbal-gold 2xl:inset-x-3.5"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {pathname !== "/book" && (
            <Link
              href="/book"
              className="hidden min-h-12 items-center gap-2.5 bg-herbal-gold px-5 py-2.5 text-base font-bold text-deep-botanical shadow-[0_6px_20px_-8px_rgba(215,185,120,0.75)] transition-colors duration-300 hover:bg-champagne whitespace-nowrap md:inline-flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-deep-botanical text-herbal-gold">
                <CalendarCheck className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span>{copy.bookShort}</span>
            </Link>
          )}
          <a
            href={CLINIC_INFO.contact.primaryPhoneHref}
            aria-label={copy.callClinic}
            title={copy.callClinic}
            className="hidden h-12 w-12 items-center justify-center border border-herbal-gold/50 text-herbal-gold transition-colors duration-300 hover:bg-herbal-gold/10 md:inline-flex"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>

          <div className="hidden items-center border border-herbal-gold/30 sm:flex" aria-label={copy.language}>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`px-2.5 py-2 text-[11px] font-semibold transition-colors ${language === "en" ? "bg-herbal-gold text-deep-botanical" : "text-soft-sage hover:text-herbal-gold"}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ta")}
              aria-pressed={language === "ta"}
              className={`px-2.5 py-2 text-[11px] font-semibold transition-colors ${language === "ta" ? "bg-herbal-gold text-deep-botanical" : "text-soft-sage hover:text-herbal-gold"}`}
            >
              தமிழ்
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center border border-herbal-gold/35 bg-forest-green/70 text-warm-ivory transition-colors hover:border-herbal-gold hover:text-herbal-gold xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-herbal-gold/15 bg-deep-botanical/98 xl:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
              <nav aria-label="Primary (mobile)" className="grid gap-1.5 sm:grid-cols-2">
                {CLINIC_INFO.navigation.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "border border-herbal-gold/35 bg-forest-green text-herbal-gold"
                          : "text-warm-ivory/90 hover:bg-forest-green/50 hover:text-herbal-gold"
                      }`}
                    >
                      <span>{navLabel(item.label)}</span>
                      <span className="text-xs text-herbal-gold/60" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center justify-between border-t border-herbal-gold/15 pt-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-soft-sage/75">{copy.language}</span>
                <div className="flex border border-herbal-gold/30" aria-label={copy.language}>
                  <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"} className={`px-3 py-2 text-xs font-semibold ${language === "en" ? "bg-herbal-gold text-deep-botanical" : "text-soft-sage"}`}>EN</button>
                  <button type="button" onClick={() => setLanguage("ta")} aria-pressed={language === "ta"} className={`px-3 py-2 text-xs font-semibold ${language === "ta" ? "bg-herbal-gold text-deep-botanical" : "text-soft-sage"}`}>தமிழ்</button>
                </div>
              </div>

              <div className="border-t border-herbal-gold/15 pt-4">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-soft-sage/75">
                  Direct Clinic Contact
                </p>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  <a
                    href={CLINIC_INFO.contact.primaryPhoneHref}
                    className="flex items-center justify-center gap-2 bg-herbal-gold px-4 py-3 text-sm font-semibold text-deep-botanical"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.callClinic}</span>
                  </a>
                  <a
                    href={CLINIC_INFO.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-herbal-gold/40 bg-forest-green/60 px-4 py-3 text-sm font-medium text-warm-ivory"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.whatsapp}</span>
                  </a>
                  <a
                    href={CLINIC_INFO.contact.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-soft-sage/30 px-4 py-3 text-sm font-medium text-soft-sage"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.directions}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

