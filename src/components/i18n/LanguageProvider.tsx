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

const TRANSLATIONS: Record<string, string> = {
  "CLINIC PHILOSOPHY": "மருத்துவமனையின் கொள்கை",
  "Every seed begins with a purpose. Every plant grows with a story. Every leaf, root, flower and herb has unique properties that have been valued through generations of traditional medicine. Just as every plant has a place in nature, responsible healthcare begins by understanding the individual, their needs and the care appropriate to them.": "ஒவ்வொரு விதைக்கும் ஒரு நோக்கம் உண்டு. ஒவ்வொரு தாவரத்திற்கும் ஒரு கதை உண்டு. இலை, வேர், மலர் மற்றும் மூலிகையின் தன்மைகள் தலைமுறைகளாக பாரம்பரிய மருத்துவத்தில் மதிக்கப்பட்டுள்ளன. ஒவ்வொருவரின் தேவையையும் புரிந்து கொள்வதே பொறுப்பான சிகிச்சையின் தொடக்கம்.",
  "Four pillars of traditional care": "பாரம்பரிய பராமரிப்பின் நான்கு தூண்கள்",
  "Supportive Siddha, Ayurvedic and naturopathic approaches, offered after individual in-person assessment. No outcome is guaranteed, and emergencies always need hospital care.": "தனிநபர் நேரடி மதிப்பீட்டிற்குப் பிறகு வழங்கப்படும் ஆதரவான சித்தா, ஆயுர்வேத மற்றும் இயற்கை மருத்துவ அணுகுமுறைகள். எந்த முடிவும் உறுதி செய்யப்படாது; அவசரநிலைகளுக்கு மருத்துவமனை சிகிச்சை அவசியம்.",
  "Classical Siddha therapies, given with care": "அக்கறையுடன் வழங்கப்படும் பாரம்பரிய சித்தா சிகிச்சைகள்",
  "Each therapy is chosen only after the practitioner has assessed the individual. They are supportive care and do not replace emergency or surgical treatment.": "ஒவ்வொரு சிகிச்சையும் மருத்துவரின் தனிநபர் மதிப்பீட்டிற்குப் பிறகே தேர்வு செய்யப்படுகிறது. இவை ஆதரவான பராமரிப்பு முறைகள்; அவசர அல்லது அறுவை சிகிச்சைக்கு மாற்றாகாது.",
  "Leaves, roots, flowers, seeds, bark and fruits": "இலைகள், வேர்கள், மலர்கள், விதைகள், பட்டைகள் மற்றும் கனிகள்",
  "Individual plant profiles are being reviewed by the practitioner and will appear here once approved. Meanwhile, explore the six plant parts traditional Siddha texts describe.": "தனிப்பட்ட தாவர விவரங்கள் மருத்துவரால் பரிசீலிக்கப்படுகின்றன; ஒப்புதல் கிடைத்ததும் இங்கு வெளியிடப்படும். அதுவரை பாரம்பரிய சித்தா நூல்கள் குறிப்பிடும் ஆறு தாவரப் பகுதிகளை அறிந்து கொள்ளுங்கள்.",
  "Visitor questions": "வருகையாளர் கேள்விகள்",
  "Location, timings, what to bring and how to reach the clinic.": "இடம், நேரம், கொண்டு வர வேண்டியவை மற்றும் மருத்துவமனைக்கு வருவது பற்றிய தகவல்கள்.",
  "N.M. Road, Avadi — since 1995.": "என்.எம். ரோடு, ஆவடி — 1995 முதல்.",
  "There is no online booking. Call or message the clinic directly, or use Google Maps directions to visit in person.": "ஆன்லைன் முன்பதிவு இல்லை. மருத்துவமனைக்கு நேரடியாக அழைக்கவும் அல்லது செய்தி அனுப்பவும்; நேரில் வர Google Maps வழிகாட்டியைப் பயன்படுத்தவும்.",
  "About Us": "எங்களைப் பற்றி",
  "Rooted in Traditional Wisdom & Individualized Care": "பாரம்பரிய ஞானத்திலும் தனிப்பட்ட பராமரிப்பிலும் வேரூன்றிய சேவை",
  "Serving Avadi Since 1995": "1995 முதல் ஆவடியில் சேவை",
  "Reach Maadurai Siddha Maruthuva Nilayam directly by phone, WhatsApp, or Google Maps directions.": "தொலைபேசி, வாட்ஸ்அப் அல்லது Google Maps வழியாக Maadurai Siddha Maruthuva Nilayam-ஐ நேரடியாகத் தொடர்பு கொள்ளுங்கள்.",
  "Treatments": "சிகிச்சைகள்",
  "Therapies": "சிகிச்சை முறைகள்",
  "Thokkanam, Vethu & Rehabilitation Support": "தொக்கணம், வேது மற்றும் மறுவாழ்வு ஆதரவு",
  "Non-invasive classical Siddha external therapies and supportive physical rehabilitation guidance.": "ஆக்கிரமிப்பற்ற பாரம்பரிய சித்தா வெளிப்புற சிகிச்சைகள் மற்றும் ஆதரவான உடல் மறுவாழ்வு வழிகாட்டுதல்.",
  "Frequently Asked Questions": "அடிக்கடி கேட்கப்படும் கேள்விகள்",
  "Patient Experiences": "நோயாளர் அனுபவங்கள்",
  "Contact & Clinic Location": "தொடர்பு மற்றும் மருத்துவமனை அமைவிடம்",
  "Nature's Pharmacy": "இயற்கையின் மருந்தகம்",
  "Home": "முகப்பு",
  "Explore Treatments": "சிகிச்சைகளைப் பார்க்கவும்",
  "Read more": "மேலும் படிக்க",
  "All questions": "அனைத்து கேள்விகளும்",
  "About the clinic": "மருத்துவமனை பற்றி",
  "Visit Nature's Pharmacy": "இயற்கையின் மருந்தகத்தைப் பார்க்கவும்",
  "Ask the clinic about a plant": "தாவரத்தைப் பற்றி மருத்துவமனையிடம் கேட்கவும்",
  "Call Clinic": "மருத்துவமனைக்கு அழைக்கவும்",
  "WhatsApp Us": "வாட்ஸ்அப் மூலம் தொடர்பு கொள்ளவும்",
  "Get Directions": "வழியைப் பெறவும்",
  "Explore": "ஆராயுங்கள்",
  "Medical disclaimer:": "மருத்துவ மறுப்பு:",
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
  const originals = useRef(new WeakMap<Text, string>());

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

  useEffect(() => {
    if (typeof document === "undefined") return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    let node: Node | null = walker.nextNode();
    while (node) {
      const parent = node.parentElement;
      if (parent && !["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) nodes.push(node as Text);
      node = walker.nextNode();
    }
    nodes.forEach((textNode) => {
      const current = textNode.textContent ?? "";
      if (!originals.current.has(textNode)) originals.current.set(textNode, current);
      const original = originals.current.get(textNode) ?? current;
      const leading = original.match(/^\s*/)?.[0] ?? "";
      const trailing = original.match(/\s*$/)?.[0] ?? "";
      const key = original.trim();
      const translated = language === "ta" ? TRANSLATIONS[key] : undefined;
      textNode.textContent = translated ? `${leading}${translated}${trailing}` : original;
    });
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

