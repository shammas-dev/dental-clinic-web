/**
 * ============================================================================
 * SITE CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit ONLY this file and `/public/images/` to customize for any dental clinic.
 * Run `npm run check` before building to validate required fields and images.
 * ============================================================================
 */

const siteConfig = {
  // --------------------------------------------------------------------------
  // 1. DEMO / PRODUCTION MODE
  // --------------------------------------------------------------------------
  isDemo: true,

  // --------------------------------------------------------------------------
  // 2. CLINIC & DOCTOR IDENTITY
  // --------------------------------------------------------------------------
  clinicName: "Smile Dental Care",
  tagline: "Comfort-Focused Family Dentistry in Kasaragod",
  doctorName: "Dr. Anjali Nair",
  doctorQualifications: "BDS, MDS — Prosthodontics & Implantology",
  doctorCredentials: [
    "BDS — Government Dental College",
    "MDS — Prosthodontics & Implantology",
    "12+ Years Clinical Practice"
  ],
  doctorLanguages: ["Malayalam", "English"],
  doctorBio:
    "Dr. Anjali Nair combines gentle chairside care with digital diagnostics so every visit feels calm, clear, and unhurried.",
  doctorQuote:
    "Great dentistry starts with listening. When every step is clear and gentle, a healthy smile feels effortless.",

  // --------------------------------------------------------------------------
  // 3. HERO & CTAS (max 8-10 words headline, includes city)
  // --------------------------------------------------------------------------
  heroHeadline: "Gentle dental care in Kasaragod",
  heroHighlightWord: "Kasaragod",
  heroRotatingWords: ["Confident", "Healthy", "Brighter"],
  heroSubheadline:
    "Comfort-focused checkups, root canal care, and family dentistry with clear pricing.",
  cta: {
    primaryLabel: "Book on WhatsApp",
    secondaryLabel: "Call Now"
  },
  ml: {
    heroSubheadline: "വേദന കുറഞ്ഞതും സുരക്ഷിതവുമായ ആധുനിക ദന്തചികിത്സ.",
    ctaHint: "വാട്സാപ്പ് വഴി വേഗം ബുക്ക് ചെയ്യാം"
  },

  // --------------------------------------------------------------------------
  // 4. LIMITED / INTRODUCTORY OFFER (hidden when enabled: false)
  // --------------------------------------------------------------------------
  offer: {
    enabled: true,
    badgeText: "New Patient Offer",
    title: "Free first consultation",
    description: "Includes oral checkup and a written treatment estimate."
  },

  // --------------------------------------------------------------------------
  // 5. TRUST & REGISTRATION
  // --------------------------------------------------------------------------
  trust: {
    registrationNumber: "KDC-14892",
    councilName: "Kerala Dental Council",
    licenseText: "Registered Dental Practice",
    googleRating: 4.9,
    googleReviewCount: 120,
    googleReviewsUrl: "https://www.google.com/maps?q=Kasaragod,Kerala"
  },

  // --------------------------------------------------------------------------
  // 6. CONTACT, LOCATION & HOURS
  // --------------------------------------------------------------------------
  phone: "+91 86064 11892",
  email: "care@smiledentalcare.example",
  address: "2nd Floor, City Centre Arcade, MG Road, Kasaragod, Kerala 671121",
  city: "Kasaragod",
  workingHours: "Mon – Sat: 9:30 AM – 7:30 PM | Sun: By Appointment",
  contact: {
    workingHours: "Mon – Sat: 9:30 AM – 7:30 PM",
    parkingInfo: "Free two-wheeler & car parking behind City Centre Arcade.",
    walkInPolicy: "Walk-ins welcome; WhatsApp booking avoids waiting.",
    landmark: "Opposite New Bus Stand, MG Road, Kasaragod"
  },
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Kasaragod,Kerala&output=embed",
  googleMapsDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=Kasaragod,Kerala",
  map: {
    lazyEmbed: true
  },
  geo: {
    lat: 12.4996,
    lng: 74.9869
  },
  instagramUrl: "https://instagram.com/",

  // --------------------------------------------------------------------------
  // 7. WHATSAPP BOOKING
  // --------------------------------------------------------------------------
  whatsapp: {
    number: "918606411892",
    bookingMessage:
      "Hi {clinicName}, I would like to book an appointment. (via website)",
    serviceMessage:
      "Hi {clinicName}, I would like to know more about {service}. (via website)"
  },

  // --------------------------------------------------------------------------
  // 8. THEME PALETTE (WCAG AA compliant: primary used for text, never mint on white)
  // --------------------------------------------------------------------------
  theme: {
    primary: "#0B6E7D",
    accent: "#7FE0CF",
    background: "#FFFFFF",
    surface: "#F4F6F8",
    textDark: "#0B1218",
    textMuted: "#475569"
  },

  // --------------------------------------------------------------------------
  // 9. STATS
  // --------------------------------------------------------------------------
  stats: [
    { value: 12, suffix: "+", label: "Years Experience" },
    { value: 98, suffix: "%", label: "Patient Comfort Score" },
    { value: 4.9, suffix: "★", decimals: 1, label: "Google Rating" },
    { value: 40, suffix: "m", label: "Avg. Visit Time" }
  ],

  // --------------------------------------------------------------------------
  // 10. SERVICES (6 cards)
  // --------------------------------------------------------------------------
  services: [
    {
      title: "Teeth Whitening",
      description:
        "Enamel-safe in-clinic whitening designed for natural brightness with minimal sensitivity.",
      icon: "whitening",
      startingPrice: "Starting from Rs. 4,500"
    },
    {
      title: "Dental Implants",
      description:
        "Digitally planned titanium implants built for natural bite comfort and durability.",
      icon: "implant",
      startingPrice: "Starting from Rs. 22,000"
    },
    {
      title: "Root Canal Care",
      description:
        "Single-sitting rotary endodontics with local anesthesia for calm tooth preservation.",
      icon: "rootcanal",
      startingPrice: "Starting from Rs. 3,500"
    },
    {
      title: "Braces & Aligners",
      description:
        "Clear aligners and ceramic braces tailored to gently align your bite.",
      icon: "aligners",
      startingPrice: "Starting from Rs. 28,000"
    },
    {
      title: "Smile Design",
      description:
        "Conservative veneers and bonding crafted to match your facial proportions.",
      icon: "smile",
      startingPrice: "Starting from Rs. 8,000"
    },
    {
      title: "Kids Dentistry",
      description:
        "Unhurried checkups, fluoride care, and sealants for growing smiles.",
      icon: "kids",
      startingPrice: "Starting from Rs. 600"
    }
  ],

  // --------------------------------------------------------------------------
  // 11. WHY CHOOSE US
  // --------------------------------------------------------------------------
  whyUs: [
    {
      title: "Class-B Sterilization",
      description:
        "Autoclave-sterilized, individually pouched instruments for every patient."
    },
    {
      title: "Comfort-First Anesthesia",
      description:
        "Topical numbing gel before local anesthesia keeps visits calm and gentle."
    },
    {
      title: "Upfront Written Estimates",
      description:
        "Review digital X-rays and clear fee options before any treatment starts."
    },
    {
      title: "Modern Digital Diagnostics",
      description:
        "Low-dose digital X-rays and intraoral views explained in plain language."
    }
  ],

  // --------------------------------------------------------------------------
  // 12. BEFORE / AFTER
  // --------------------------------------------------------------------------
  beforeAfter: {
    eyebrow: "Clinical Results",
    title: "Conservative Smile Restoration",
    subtitle:
      "Drag the handle or use arrow keys to compare before and after treatment.",
    beforeLabel: "Before",
    afterLabel: "After",
    caption: "Results vary. Photos shared with patient consent."
  },

  // --------------------------------------------------------------------------
  // 13. TREATMENT PROCESS (4 steps)
  // --------------------------------------------------------------------------
  process: [
    {
      step: "01",
      title: "Consult",
      description: "Share your concerns in an unhurried chairside conversation."
    },
    {
      step: "02",
      title: "Diagnosis",
      description: "Low-dose digital X-rays show what is needed clearly on screen."
    },
    {
      step: "03",
      title: "Treatment",
      description: "Gentle, modern care with comfort-focused numbing protocols."
    },
    {
      step: "04",
      title: "Follow-up",
      description: "Clear aftercare steps and WhatsApp check-ins as you heal."
    }
  ],

  // --------------------------------------------------------------------------
  // 14. PRICING
  // --------------------------------------------------------------------------
  pricingNote: "Final cost after consultation",
  pricing: [
    {
      name: "Preventive Checkup",
      price: "Starting from Rs. 500",
      period: "per visit",
      description: "Routine oral exam, scaling, and preventive hygiene plan.",
      features: [
        "Comprehensive oral exam",
        "Ultrasonic scaling & polish",
        "Digital X-ray if indicated",
        "Written care plan"
      ],
      highlighted: false
    },
    {
      name: "Smile Brightening Pack",
      price: "Starting from Rs. 4,500",
      period: "complete session",
      description: "Scaling and sensitivity-safe in-clinic whitening.",
      features: [
        "Full stain & tartar removal",
        "In-clinic whitening session",
        "Desensitizing enamel gel",
        "Aftercare guide"
      ],
      highlighted: true,
      badge: "Popular"
    },
    {
      name: "Restorative Care",
      price: "Starting from Rs. 3,500",
      period: "per tooth",
      description: "Rotary root canal care and tooth-colored fillings.",
      features: [
        "Digital apex-located RCT",
        "Composite tooth filling",
        "Comfort-focused numbing",
        "Follow-up check included"
      ],
      highlighted: false
    }
  ],

  // --------------------------------------------------------------------------
  // 15. TESTIMONIALS (source: "Google" | "Practo" | "Sample")
  // --------------------------------------------------------------------------
  testimonials: [
    {
      name: "Meera Krishnan",
      treatment: "Root Canal Care",
      source: "Sample",
      rating: 5,
      quote:
        "Dr. Anjali explained every step calmly before starting. The visit was much gentler than I expected."
    },
    {
      name: "Faisal Rahman",
      treatment: "Teeth Whitening",
      source: "Sample",
      rating: 5,
      quote:
        "Clean clinic, punctual slot, and clear pricing shared upfront before treatment."
    },
    {
      name: "Lakshmi Menon",
      treatment: "Kids Dentistry",
      source: "Sample",
      rating: 5,
      quote:
        "My child felt completely comfortable during his checkup. Warm and patient care."
    }
  ],

  // --------------------------------------------------------------------------
  // 16. FAQs
  // --------------------------------------------------------------------------
  faqs: [
    {
      question: "Is it painful?",
      answer:
        "We apply topical numbing gel before gentle local anesthesia so you feel only light pressure during procedures."
    },
    {
      question: "How much does it cost?",
      answer:
        "Routine checkups start from Rs. 500. After your exam, we share a clear written estimate before any treatment begins."
    },
    {
      question: "Do you offer EMI or phased payments?",
      answer:
        "Yes, phased payment options are available for aligners, implants, and multi-visit care—ask during your consultation."
    },
    {
      question: "Is sterilization done between patients?",
      answer:
        "Yes. All reusable instruments undergo ultrasonic cleaning, individual pouching, and Class-B autoclave sterilization."
    },
    {
      question: "Are kids welcome?",
      answer:
        "Yes, we welcome children of all ages for gentle introductory checkups, fluoride care, and cavity prevention."
    },
    {
      question: "Do I need an appointment or are walk-ins okay?",
      answer:
        "Walk-ins are welcome during clinic hours, though booking on WhatsApp ensures zero waiting time."
    }
  ],

  // --------------------------------------------------------------------------
  // 17. IMAGES (paths relative to /public)
  // --------------------------------------------------------------------------
  images: {
    hero: "/images/hero-closeup.webp",
    clinic: "/images/hero-clinic.webp",
    doctor: "/images/doctor.webp",
    patient: "/images/patient-chair.webp",
    scan: "/images/dental-scan.webp",
    before: "/images/before.webp",
    after: "/images/after.webp"
  },

  // --------------------------------------------------------------------------
  // 18. SEO, ANALYTICS & DISCLAIMER
  // --------------------------------------------------------------------------
  seo: {
    title: "Smile Dental Care | Gentle Modern Dentistry in Kasaragod",
    description:
      "Visit Dr. Anjali Nair at Smile Dental Care, Kasaragod for comfort-focused checkups, root canal care, dental implants, and family dentistry.",
    ogImage: "/images/hero-closeup.webp",
    canonicalUrl: "https://smiledentalcare.example/"
  },
  analytics: {
    plausibleDomain: "",
    gaMeasurementId: ""
  },
  disclaimer:
    "Clinical outcomes vary by individual. All treatments are planned after an in-clinic examination.",

  // --------------------------------------------------------------------------
  // 19. ANIMATION TOGGLES
  // --------------------------------------------------------------------------
  animation: {
    enableBlur: true,
    enableSmoothScroll: true,
    enable3D: true,
    liteMode: "auto",
    intensity: "subtle" // "full" | "subtle" | "off"
  }
};

export default siteConfig;
