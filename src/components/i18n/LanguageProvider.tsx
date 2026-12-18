"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

export type Language = "en" | "ta";

const COPY = {
  en: {
    language: "Language",
    english: "English",
    tamil: "தமிழ்",
    callClinic: "Call Clinic",
    bookAppointment: "Book an Appointment",
    bookShort: "Book Appointment",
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
    bookAppointment: "சந்திப்பு முன்பதிவு",
    bookShort: "முன்பதிவு செய்யவும்",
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
  // Book an Appointment page and the large booking buttons
  "Book an Appointment": "சந்திப்பு முன்பதிவு",
  "Book Appointment": "முன்பதிவு செய்யவும்",
  Call: "அழைக்க",
  Directions: "வழி",
  "Send a request for a consultation token. The clinic will call you to confirm the day and time.":
    "ஆலோசனை டோக்கனுக்கு கோரிக்கை அனுப்புங்கள். நாள் மற்றும் நேரத்தை உறுதிப்படுத்த மருத்துவமனை உங்களை அழைக்கும்.",
  "Patient name": "நோயாளியின் பெயர்",
  "Mobile number": "கைபேசி எண்",
  "Preferred date": "விரும்பும் தேதி",
  "Choose a date": "தேதியைத் தேர்ந்தெடுக்கவும்",
  "Session": "நேரப் பிரிவு",
  "Morning": "காலை",
  "Evening": "மாலை",
  "Doctor": "மருத்துவர்",
  "Any doctor": "எந்த மருத்துவரும்",
  "First visit?": "முதல் வருகையா?",
  "First visit": "முதல் வருகை",
  "Visited before": "முன்பு வந்துள்ளேன்",
  "Anything the clinic should know (optional)": "மருத்துவமனை அறிய வேண்டியவை (விருப்பம்)",
  "A few words only. Please do not write medical details here.":
    "சில வார்த்தைகள் மட்டும். மருத்துவ விவரங்களை இங்கே எழுத வேண்டாம்.",
  "The clinic may call me on this number about this visit.":
    "இந்த வருகை பற்றி மருத்துவமனை இந்த எண்ணில் என்னை அழைக்கலாம்.",
  "Send request": "கோரிக்கையை அனுப்பவும்",
  "Request sent": "கோரிக்கை அனுப்பப்பட்டது",
  "This is a request, not a confirmed appointment yet.": "இது ஒரு கோரிக்கை மட்டுமே; இன்னும் உறுதி செய்யப்பட்ட சந்திப்பு அல்ல.",
  "How it works": "எப்படி செயல்படுகிறது",
  "Choose a day and morning or evening.": "நாளையும் காலை அல்லது மாலையையும் தேர்ந்தெடுக்கவும்.",
  "The clinic calls you to confirm your token.": "உங்கள் டோக்கனை உறுதிப்படுத்த மருத்துவமனை அழைக்கும்.",
  "Come at your token time. Pay at the front desk.": "டோக்கன் நேரத்தில் வாருங்கள். கட்டணத்தை வரவேற்பில் செலுத்துங்கள்.",
  "The clinic is closed on Sundays. For anything urgent, please call.":
    "ஞாயிற்றுக்கிழமை மருத்துவமனை விடுமுறை. அவசரத் தேவைக்கு அழைக்கவும்.",
  "Your details": "உங்கள் விவரங்கள்",
  "Online requests open soon": "இணையக் கோரிக்கைகள் விரைவில் தொடங்கும்",
  "For now, please call the clinic to book your token.": "தற்போது டோக்கன் பெற மருத்துவமனையை அழைக்கவும்.",
  "CLINIC PHILOSOPHY": "மருத்துவமனையின் கொள்கை",
  "ESTABLISHED": "தொடங்கிய ஆண்டு",
  "LOCATION": "இடம்",
  "LEAD PRACTITIONER": "முதன்மை மருத்துவர்",
  "TRADITIONAL SYSTEMS": "பாரம்பரிய மருத்துவ முறைகள்",
  "CLASSICAL EXTERNAL THERAPIES": "பாரம்பரிய வெளிப்புற சிகிச்சைகள்",
  "ADDRESS": "முகவரி",
  "TIMINGS": "நேரம்",
  "CONTACT": "தொடர்பு",
  "INTEGRATED TRADITIONAL & FUNCTIONAL MOBILITY CARE": "ஒருங்கிணைந்த பாரம்பரிய மற்றும் இயக்கப் பராமரிப்பு",
  "Pain-Management & Rehabilitation Support": "வலி மேலாண்மை மற்றும் மறுவாழ்வு ஆதரவு",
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
  "Established in 1995, Maadurai Siddha Maruthuva Nilayam has been a part of traditional healthcare on N.M. Road, Avadi for over three decades. Led by Dr. D. Jayakumar, the clinic brings together traditional Siddha and Ayurvedic principles with personalized naturopathic lifestyle guidance.": "1995 முதல் Maadurai Siddha Maruthuva Nilayam ஆவடி என்.எம். ரோட்டில் பாரம்பரிய சுகாதார சேவையின் ஒரு பகுதியாக உள்ளது. டாக்டர் டி. ஜெயகுமார் தலைமையில், சித்தா மற்றும் ஆயுர்வேதக் கொள்கைகளுடன் தனிப்பட்ட இயற்கை மருத்துவ வழிகாட்டுதலும் வழங்கப்படுகிறது.",
  "Discover traditional Siddha, Ayurveda and naturopathic approaches to healthcare at Maadurai Siddha Maruthuva Nilayam, led by Dr. D. Jayakumar in Avadi.": "ஆவடியில் டாக்டர் டி. ஜெயகுமார் தலைமையில் சித்தா, ஆயுர்வேதம் மற்றும் இயற்கை மருத்துவ அணுகுமுறைகளை அறிந்து கொள்ளுங்கள்.",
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
  "ROOTED IN AVADI": "ஆவடியில் வேரூன்றிய சேவை",
  "AREAS OF CARE": "சிகிச்சைப் பிரிவுகள்",
  "EXTERNAL THERAPIES": "வெளிப்புற சிகிச்சைகள்",
  "NATURE'S PHARMACY": "இயற்கையின் மருந்தகம்",
  "BEFORE YOU VISIT": "வருவதற்கு முன்",
  "VISIT THE CLINIC": "மருத்துவமனைக்கு வருக",
  "Keep scrolling to move through the gallery": "காட்சிகளைப் பார்க்க கீழே செல்லவும்",
  "Traditional structural support for joints, spine, and mobility": "மூட்டுகள், முதுகெலும்பு மற்றும் இயக்கத்திற்கான பாரம்பரிய ஆதரவு",
  "Gentle herbal & steam traditions for sinus, throat, and breathing comfort": "சைனஸ், தொண்டை மற்றும் சுவாச வசதிக்கான மென்மையான மூலிகை மற்றும் நீராவி முறைகள்",
  "Time-honored Siddha external applications and physical rehabilitation": "காலம் கடந்த சித்தா வெளிப்புற பயன்பாடுகள் மற்றும் உடல் மறுவாழ்வு",
  "Classical herbal formulations and natural digestive lifestyle balance": "பாரம்பரிய மூலிகை தயாரிப்புகள் மற்றும் இயற்கையான செரிமான வாழ்க்கைமுறை சமநிலை",
  "Thokkanam is a traditional Siddha external therapy utilizing specific manual techniques with warm, herb-infused medicated oils (Thylam) tailored to muscular, joint, and nerve comfort.": "தொக்கணம் என்பது சூடான மூலிகை கலந்த மருத்துவ எண்ணெய்களைப் பயன்படுத்தி, தசைகள், மூட்டுகள் மற்றும் நரம்புகளின் நலனுக்காக வழங்கப்படும் பாரம்பரிய சித்தா வெளிப்புற சிகிச்சையாகும்.",
  "Vethu uses gentle steam infused with carefully chosen medicinal leaves and roots to encourage warmth, ease stiffness, and support upper respiratory and sinus comfort.": "வேது சிகிச்சையில் தேர்ந்தெடுக்கப்பட்ட மருத்துவ இலைகள் மற்றும் வேர்களுடன் கூடிய மென்மையான நீராவி பயன்படுத்தப்படுகிறது; இது உடல் வெப்பம், இறுக்கம் மற்றும் மேல் சுவாச வசதிக்கு ஆதரவளிக்கிறது.",
  "Combining classical external Siddha applications with gentle physiotherapy support, mobility routines, and posture education for long-term everyday function.": "பாரம்பரிய சித்தா வெளிப்புற சிகிச்சைகளுடன் மென்மையான உடற்பயிற்சி ஆதரவு, இயக்கப் பயிற்சிகள் மற்றும் உடல் நிலை வழிகாட்டுதலை இணைத்து அன்றாட செயல்பாட்டிற்கு நீண்டகால ஆதரவு வழங்கப்படுகிறது.",
  "Fresh and dried foliage — the most familiar part of many plants in South Indian households and traditional texts.": "புதிய மற்றும் உலர்ந்த இலைகள் — தென்னிந்திய வீடுகளிலும் பாரம்பரிய நூல்களிலும் பரவலாக அறியப்படும் தாவரப் பகுதி.",
  "Roots and rhizomes gathered, cleaned and dried — among the most frequently catalogued parts in classical botanical literature.": "சேகரிக்கப்பட்டு, சுத்தம் செய்து உலர்த்தப்பட்ட வேர்கள் மற்றும் கிழங்குகள் — பாரம்பரிய தாவரவியல் நூல்களில் அடிக்கடி பதிவாகும் பகுதிகள்.",
  "Blossoms valued for colour, fragrance and seasonal character in Tamil botanical heritage.": "தமிழ் தாவர மரபில் நிறம், மணம் மற்றும் பருவத் தன்மைக்காக மதிக்கப்படும் மலர்கள்.",
  "Seeds that carry a plant's next generation, many familiar from everyday South Indian kitchens.": "தாவரத்தின் அடுத்த தலைமுறையை உருவாக்கும் விதைகள்; தென்னிந்திய சமையலறைகளில் பல பொதுவாகப் பயன்படுத்தப்படுகின்றன.",
  "The protective outer layer of mature trees, documented for generations in Indian botanical texts.": "முதிர்ந்த மரங்களின் பாதுகாப்பான வெளிப்புற அடுக்கு; இந்திய தாவரவியல் நூல்களில் தலைமுறைகளாகப் பதிவாகியுள்ளது.",
  "Fruits celebrated in Tamil literature and classical traditions as part of a plant's seasonal cycle.": "தமிழ் இலக்கியம் மற்றும் பாரம்பரியங்களில் தாவரத்தின் பருவச் சுழற்சியின் ஒரு பகுதியாகக் கொண்டாடப்படும் கனிகள்.",
  "Rooted in nature. Guided by knowledge. Dedicated to care.": "இயற்கையில் வேரூன்றி. அறிவால் வழிநடத்தப்பட்டு. அக்கறையுடன் பராமரித்து.",
  "Rooted in Nature. Guided by Knowledge. Dedicated to Care.": "இயற்கையில் வேரூன்றி. அறிவால் வழிநடத்தப்பட்டு. அக்கறையுடன் பராமரித்து.",
  "Traditional Siddha, Ayurveda and naturopathic care on N.M. Road, Avadi. This website is informational only — there is no online booking.": "ஆவடி என்.எம். ரோட்டில் பாரம்பரிய சித்தா, ஆயுர்வேத மற்றும் இயற்கை மருத்துவ பராமரிப்பு. இந்த இணையதளம் தகவலுக்காக மட்டுமே; ஆன்லைன் முன்பதிவு இல்லை.",
  "The clinic is located at No. 158, N.M. Road, Behind Bhora Eye Hospital, Avadi, Chennai – 600054, Tamil Nadu, India. Nearby landmarks include Bhora Eye Hospital, Avadi Check Post, and Ramarathna Theatre.": "மருத்துவமனை எண் 158, என்.எம். ரோடு, போரா கண் மருத்துவமனை பின்புறம், ஆவடி, சென்னை – 600054, தமிழ்நாடு, இந்தியா என்ற முகவரியில் அமைந்துள்ளது. அருகிலுள்ள அடையாளங்கள் போரா கண் மருத்துவமனை, ஆவடி செக் போஸ்ட் மற்றும் ராமரத்னா திரையரங்கம்.",
  "Please call before visiting to confirm today's timings.": "வருவதற்கு முன் இன்றைய நேரத்தை உறுதிப்படுத்த அழைக்கவும்.",
  "Monday – Saturday: 10:30 AM – 7:30 PM": "திங்கள் – சனி: காலை 10:30 – மாலை 7:30",
  "Sunday: Closed / Prior arrangement": "ஞாயிறு: மூடப்பட்டது / முன் ஏற்பாடு தேவை",
  "Landmarks:  Behind Bhora Eye Hospital · Near Avadi Check Post · Near Ramarathna Theatre": "அடையாளங்கள்: போரா கண் மருத்துவமனை பின்புறம் · ஆவடி செக் போஸ்ட் அருகில் · ராமரத்னா திரையரங்கம் அருகில்",
  "The information on this website is provided for educational and informational purposes only and does not substitute professional medical advice, diagnosis or treatment. Individual results may vary. Emergency medical conditions require appropriate emergency medical care.": "இந்த இணையதளத் தகவல்கள் கல்வி மற்றும் தகவல் நோக்கங்களுக்காக மட்டுமே வழங்கப்படுகின்றன; அவை தொழில்முறை மருத்துவ ஆலோசனை, நோயறிதல் அல்லது சிகிச்சைக்கு மாற்றாகாது. தனிநபர் முடிவுகள் மாறுபடலாம். அவசர மருத்துவ நிலைகளுக்கு உரிய அவசர சிகிச்சை அவசியம்.",
  "What are the clinic consultation hours?": "மருத்துவமனையின் ஆலோசனை நேரம் என்ன?",
  "How can I contact the clinic? Is there online appointment booking?": "மருத்துவமனையை எவ்வாறு தொடர்பு கொள்வது? ஆன்லைன் முன்பதிவு உள்ளதா?",
  "What documents or medical records should a visitor bring?": "வருகையாளர் எந்த ஆவணங்கள் அல்லது மருத்துவப் பதிவுகளை கொண்டு வர வேண்டும்?",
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
  "Book an Appointment": "சந்திப்பு முன்பதிவு",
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

