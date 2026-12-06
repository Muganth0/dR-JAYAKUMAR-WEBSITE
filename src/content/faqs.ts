export interface FaqItem {
  id: string;
  category: "Clinic & Visit" | "Care & Pharmacy" | "Information & Policy";
  question: string;
  answer: string;
  verificationNote?: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-location",
    category: "Clinic & Visit",
    question: "Where is Maadurai Siddha Maruthuva Nilayam located in Avadi?",
    answer:
      "The clinic is located at No. 158, N.M. Road, Behind Bhora Eye Hospital, Avadi, Chennai – 600054, Tamil Nadu, India. Nearby landmarks include Bhora Eye Hospital, Avadi Check Post, and Ramarathna Theatre.",
  },
  {
    id: "faq-hours",
    category: "Clinic & Visit",
    question: "What are the clinic consultation hours?",
    answer:
      "Supplied clinic hours are Monday to Saturday from 10:30 AM to 7:30 PM. Sunday status is listed as closed or by prior arrangement. Visitors are encouraged to call +91 98416 76567 before visiting to confirm daily availability.",
    verificationNote: "Daily and Sunday hours require final clinic confirmation before launch.",
  },
  {
    id: "faq-contact-how",
    category: "Information & Policy",
    question: "How can I contact the clinic? Is there online appointment booking?",
    answer:
      "This website is strictly informational and does not offer online appointment booking, registration forms, or calendars. You may contact the clinic directly by calling +91 98416 76567, messaging via WhatsApp on the verified clinic number, or using Google Maps directions to visit in person.",
  },
  {
    id: "faq-documents",
    category: "Clinic & Visit",
    question: "What documents or medical records should a visitor bring?",
    answer:
      "Visitors are encouraged to bring any relevant previous diagnostic reports, X-rays, MRI/scan summaries, discharge notes, or a list of current medications so the practitioner can review the full context responsibly.",
  },
  {
    id: "faq-pharmacy",
    category: "Care & Pharmacy",
    question: "Are traditional Siddha formulations and Nature's Pharmacy herbs available at the clinic?",
    answer:
      "The clinic works with traditional formulations such as Chooranam, Legiyam, and Thylam as part of individualized care. Specific availability and suitability are discussed directly during in-person consultation rather than through online ordering.",
  },
  {
    id: "faq-systems",
    category: "Care & Pharmacy",
    question: "Which traditional healthcare systems are practiced at the clinic?",
    answer:
      "Led by Dr. Jayakumar since 1995, the clinic integrates traditional Siddha and Ayurvedic principles with personalized naturopathic lifestyle guidance, alongside ENT and traditional musculoskeletal care.",
    verificationNote: "Practitioner initials and formal credentials are awaiting clinic confirmation.",
  },
  {
    id: "faq-emergency",
    category: "Information & Policy",
    question: "Does traditional care replace emergency hospital treatment?",
    answer:
      "No. Educational information and traditional healthcare services do not substitute for emergency medical care, surgery, or urgent hospital treatment. Acute medical emergencies should always receive immediate emergency hospital attention.",
  },
];
