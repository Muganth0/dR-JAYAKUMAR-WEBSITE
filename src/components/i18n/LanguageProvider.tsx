"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

export type Language = "en" | "ta";

const COPY = {
  en: {
    language: "Language",
    english: "English",
    tamil: "தமிழ்",
    callClinic: "Call Clinic",
    whatsapp: "WhatsApp Us",
    directions: "Get Directions",
    exploreTreatments: "Explore Treatments",
    replayStory: "Replay botanical story",
    skip: "Skip to main content",
    scrollExplore: "Scroll to explore",
    established: "Established",
    location: "Location",
    leadPractitioner: "Lead Practitioner",
    clinicPhilosophy: "Clinic philosophy",
    rooted: "Rooted in Avadi",
    areasOfCare: "Areas of care",
    externalTherapies: "External therapies",
    pharmacy: "Nature's Pharmacy",
    beforeVisit: "Before you visit",
    visitorQuestions: "Visitor questions",
    visitClinic: "Visit the clinic",
    address: "Address",
    timings: "Timings",
    contact: "Contact",
    allQuestions: "All questions",
    aboutClinic: "About the clinic",
    visitPharmacy: "Visit Nature's Pharmacy",
    askPlant: "Ask the clinic about a plant",
  },
  ta: {
    language: "மொழி",
    english: "English",
    tamil: "தமிழ்",
    callClinic: "மருத்துவமனைக்கு அழைக்கவும்",
    whatsapp: "வாட்ஸ்அப் மூலம் தொடர்பு கொள்ளவும்",
    directions: "வழியைப் பெறவும்",
    exploreTreatments: "சிகிச்சைகளைப் பார்க்கவும்",
    replayStory: "தாவரக் கதையை மீண்டும் பார்க்கவும்",
    skip: "முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்",
    scrollExplore: "மேலும் பார்க்க கீழே செல்லவும்",
    established: "தொடங்கிய ஆண்டு",
    location: "இடம்",
    leadPractitioner: "முதன்மை மருத்துவர்",
    clinicPhilosophy: "மருத்துவமனையின் கொள்கை",
    rooted: "ஆவடியில் வேரூன்றிய சேவை",
    areasOfCare: "சிகிச்சைப் பிரிவுகள்",
    externalTherapies: "வெளிப்புற சிகிச்சைகள்",
    pharmacy: "இயற்கையின் மருந்தகம்",
    beforeVisit: "வருவதற்கு முன்",
    visitorQuestions: "வருகையாளர் கேள்விகள்",
    visitClinic: "மருத்துவமனைக்கு வருக",
    address: "முகவரி",
    timings: "நேரம்",
    contact: "தொடர்பு",
    allQuestions: "அனைத்து கேள்விகளும்",
    aboutClinic: "மருத்துவமனை பற்றி",
    visitPharmacy: "இயற்கையின் மருந்தகத்தைப் பார்க்கவும்",
    askPlant: "தாவரத்தைப் பற்றி மருத்துவமனையிடம் கேட்கவும்",
  },
} as const;

type Copy = (typeof COPY)[Language];

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  copy: Copy;
  navLabel: (label: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const TAMIL_NAV: Record<string, string> = {
  "Home": "முகப்பு",
  "About Us": "எங்களைப் பற்றி",
  "Treatments": "சிகிச்சைகள்",
  "Therapies": "சிகிச்சை முறைகள்",
  "Patient Experiences": "நோயாளர் அனுபவங்கள்",
  "FAQs": "கேள்விகள்",
  "Contact": "தொடர்பு",
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const hydrated = useRef(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("maadurai-language");
    queueMicrotask(() => {
      if (stored === "ta" || stored === "en") setLanguageState(stored);
      hydrated.current = true;
    });
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "ta" ? "ta" : "en";
    if (hydrated.current) window.localStorage.setItem("maadurai-language", language);
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage: setLanguageState,
    copy: COPY[language],
    navLabel: (label) => language === "ta" ? (TAMIL_NAV[label] ?? label) : label,
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

