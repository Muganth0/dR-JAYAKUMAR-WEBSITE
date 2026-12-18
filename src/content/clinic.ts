export interface VerificationItem {
  id: string;
  label: string;
  suppliedValue: string;
  status: "pending-clinic-approval";
  note: string;
}

export const CLINIC_INFO = {
  name: "Maadurai Siddha Maruthuva Nilayam",
  shortName: "Maadurai Siddha",
  establishedYear: 1995,
  servingPhrase: "Serving Avadi Since 1995",
  tagline: "Rooted in Nature. Guided by Knowledge. Dedicated to Care.",
  heroHeadline: "THE WISDOM OF NATURE. THE ART OF TRADITIONAL HEALING.",
  heroSubheadline:
    "Discover traditional Siddha, Ayurveda and naturopathic approaches to healthcare at Maadurai Siddha Maruthuva Nilayam, led by Dr. D. Jayakumar in Avadi.",
  corePhilosophy:
    "Every seed begins with a purpose. Every plant grows with a story. Every leaf, root, flower and herb has unique properties that have been valued through generations of traditional medicine. Just as every plant has a place in nature, responsible healthcare begins by understanding the individual, their needs and the care appropriate to them.",
  aboutDirection:
    "Established in 1995, Maadurai Siddha Maruthuva Nilayam has been a part of traditional healthcare on N.M. Road, Avadi for over three decades. Led by Dr. D. Jayakumar, the clinic brings together traditional Siddha and Ayurvedic principles with personalized naturopathic lifestyle guidance.",
  practitioner: {
    name: "Dr. D. Jayakumar",
    role: "Lead Practitioner — Traditional Siddha, Ayurveda & Naturopathy",
    /** Formal qualifications/registration are NOT published until confirmed. */
    credentialsVerified: false,
    logoSrc: "/images/doctor/dj-logo.jpg",
    bannerSrc: "/images/doctor/dr-d-jayakumar-banner.jpg",
  },
  specializations: [
    "Siddha",
    "Ayurveda",
    "Naturopathy",
    "ENT Care",
    "Traditional Musculoskeletal Care",
  ],
  contact: {
    addressLine: "No. 158, N.M. Road, Behind Bhora Eye Hospital",
    cityRegion: "Avadi, Chennai – 600054, Tamil Nadu, India",
    fullAddress:
      "No. 158, N.M. Road, Behind Bhora Eye Hospital, Avadi, Chennai – 600054, Tamil Nadu, India",
    landmarks: [
      "Behind Bhora Eye Hospital",
      "Near Avadi Check Post",
      "Near Ramarathna Theatre",
    ],
    primaryPhoneDisplay: "+91 98416 76567",
    primaryPhoneHref: "tel:+919841676567",
    additionalPhoneDisplay: "+91 87545 05060",
    additionalPhoneHref: "tel:+918754505060",
    /** Hidden on the public site until the clinic confirms the line is active. */
    additionalPhoneVerified: false,
    whatsappHref: "https://wa.me/919841676567",
    whatsappNote:
      "Direct WhatsApp connection to the verified clinic number. Please do not share sensitive medical histories via initial chat.",
    /** Google Maps search for the supplied address (no invented coordinates). */
    directionsHref:
      "https://www.google.com/maps/search/?api=1&query=Maadurai+Siddha+Maruthuva+Nilayam+No+158+NM+Road+Behind+Bhora+Eye+Hospital+Avadi+Chennai+600054",
    mapEmbedSrc:
      "https://maps.google.com/maps?q=No.%20158,%20N.M.%20Road,%20Avadi,%20Chennai%20600054&t=&z=16&ie=UTF8&iwloc=&output=embed",
    /** False until the clinic confirms the exact Google Maps place/pin. */
    mapPinVerified: false,
    mapPublicNote:
      "Map position is based on the street address. Use the landmarks above or call the clinic if you need help finding us.",
  },
  hours: {
    weekdays: "Monday – Saturday: 10:30 AM – 7:30 PM",
    sunday: "Sunday: Closed / Prior arrangement",
    /** False until the clinic confirms current timings. */
    verified: false,
    publicNote: "Please call before visiting to confirm today's timings.",
  },
  disclaimer:
    "The information on this website is provided for educational and informational purposes only and does not substitute professional medical advice, diagnosis or treatment. Individual results may vary. Emergency medical conditions require appropriate emergency medical care.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Treatments", href: "/treatments" },
    { label: "Therapies", href: "/therapies" },
    { label: "Patient Experiences", href: "/patient-experiences" },
    { label: "FAQs", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Book an Appointment", href: "/book" },
  ],
  verificationChecklist: [
    {
      id: "practitioner-credentials",
      label: "Lead Practitioner Qualifications & Registration",
      suppliedValue: "Dr. D. Jayakumar (initial confirmed via uploaded logo & banner)",
      status: "pending-clinic-approval",
      note: "Confirm formal qualifications and registration number before launch.",
    },
    {
      id: "secondary-phone",
      label: "Additional Reception Line",
      suppliedValue: "+91 87545 05060",
      status: "pending-clinic-approval",
      note: "Hidden on the public site. Set contact.additionalPhoneVerified to true once confirmed active.",
    },
    {
      id: "consultation-hours",
      label: "Daily & Sunday Hours",
      suppliedValue: "Mon–Sat 10:30 AM–7:30 PM; Sunday closed / prior arrangement",
      status: "pending-clinic-approval",
      note: "Confirm current operating hours and Sunday status.",
    },
    {
      id: "reviews-rating",
      label: "Rating & Review Count",
      suppliedValue: "Rating and review count referenced in source document",
      status: "pending-clinic-approval",
      note: "Not displayed anywhere, including structured data, until verified from the live public listing.",
    },
    {
      id: "testimonials-consent",
      label: "Patient Experience Permissions",
      suppliedValue: "3 experiences referenced in the clinic source document",
      status: "pending-clinic-approval",
      note: "Unpublished. Verify authenticity, exact wording and written consent, then set status to Published.",
    },
    {
      id: "botanical-review",
      label: "Nature's Pharmacy Botanical Entries",
      suppliedValue: "Traditional plant profiles",
      status: "pending-clinic-approval",
      note: "All entries unpublished. Practitioner must approve text, references and plant-specific photographs before status is set to Published.",
    },
    {
      id: "map-pin",
      label: "Google Maps Pin & Place URL",
      suppliedValue: "No. 158, N.M. Road, Behind Bhora Eye Hospital, Avadi",
      status: "pending-clinic-approval",
      note: "Verify exact Google Maps place link and pin position.",
    },
  ] satisfies VerificationItem[],
} as const;

