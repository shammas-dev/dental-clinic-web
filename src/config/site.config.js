/**
 * ============================================================================
 * SITE CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit ONLY this file and `/public/images/` to customize for any dental clinic.
 * ============================================================================
 */

const siteConfig = {
  isDemo: false,

  // --------------------------------------------------------------------------
  // 1. CLINIC & DOCTOR IDENTITY
  // --------------------------------------------------------------------------
  clinicName: "Smile Dental",
  tagline: "Family-Friendly Dental Care",
  doctorName: "Dr. Anjali Nair",
  doctorQualifications: "Lead Dental Specialist • BDS, MDS",
  doctorBio:
    "We deliver personalized dental treatments with modern technology and gentle care ensuring healthy confident smiles for every patient.",
  doctorQuote:
    "Great dentistry starts with listening. When every step is clear and gentle, a healthy smile feels effortless.",

  // --------------------------------------------------------------------------
  // 2. HERO COPY & FLOATING NAV
  // --------------------------------------------------------------------------
  heroHeadline: "Gentle Care for a Brighter Smile",
  heroSubheadline:
    "Personalized, painless dental treatments in a calm modern clinic—combining digital precision with gentle chairside care.",
  heroPreviewCard: {
    text: "Restore natural healthy confident dental growth.",
    rating: "4.9",
    ratingLabel: "Rating"
  },
  heroServicePills: [
    "Dental Checkup",
    "Teeth Cleaning",
    "Tooth Filling",
    "Gum Treatment",
    "Retainers"
  ],

  // --------------------------------------------------------------------------
  // 3. CONTACT, LOCATION & HOURS
  // --------------------------------------------------------------------------
  phone: "+91 86064 11892",
  email: "care@smiledentalcare.example",
  address: "2nd Floor, City Centre Arcade, MG Road, Kasaragod, Kerala 671121",
  city: "Kasaragod",
  workingHours: "Mon – Sat: 9:30 AM – 7:30 PM",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Kasaragod,Kerala&output=embed",
  instagramUrl: "https://instagram.com/",

  // --------------------------------------------------------------------------
  // 4. WHATSAPP BOOKING
  // --------------------------------------------------------------------------
  whatsapp: {
    number: "918606411892",
    bookingMessage: "Hi {clinicName}, I would like to book an appointment.",
    serviceMessage:
      "Hi {clinicName}, I would like to know more about {service}."
  },

  // --------------------------------------------------------------------------
  // 5. THEME PALETTE
  // --------------------------------------------------------------------------
  theme: {
    primary: "#0B6E7D",
    accent: "#0F8496",
    background: "#FFFFFF",
    surface: "#F3F6F8",
    textDark: "#0B1218",
    textMuted: "#475569"
  },

  // --------------------------------------------------------------------------
  // 6. SUB-HERO 4-STEP PROCESS BAR
  // --------------------------------------------------------------------------
  process: [
    { step: "01", title: "Smile Assessment", description: "Calm chairside review of your goals and dental health." },
    { step: "02", title: "Care Planning", description: "Digital X-rays and transparent treatment options." },
    { step: "03", title: "Treatment Process", description: "Gentle, minimally invasive clinical procedures." },
    { step: "04", title: "Dental Maintenance", description: "Simple aftercare and preventive check-ins." }
  ],

  // --------------------------------------------------------------------------
  // 7. ABOUT KPIs
  // --------------------------------------------------------------------------
  stats: [
    { value: 98, suffix: "%", label: "Satisfaction Rate" },
    { value: 2, suffix: "k+", label: "Smiles Transformed" },
    { value: 4.9, suffix: "*", decimals: 1, label: "Customer Rating" }
  ],

  // --------------------------------------------------------------------------
  // 8. FEATURE TREATMENT & METRICS
  // --------------------------------------------------------------------------
  featureTreatment: {
    eyebrow: "Feature Treatment",
    title: "Advanced Dental Care for a Healthier Smile",
    subtitle:
      "Join patients achieving healthier, brighter smiles through gentle clinical diagnostics and personalized care plans.",
    doctorRating: "4.9",
    doctorReviews: "45+ reviews",
    doctorNote:
      "Direct chairside & video consultations tailored to your comfort, schedule, and long-term oral health.",
    visitsPerYear: "2",
    avgTimeMins: "40",
    progressPercent: 60
  },

  // --------------------------------------------------------------------------
  // 9. WHY CHOOSE BENTO CARDS
  // --------------------------------------------------------------------------
  bento: {
    title: "Why Choose Precision Dental?",
    scanTitle: "Complete Oral Diagnostics",
    rewardsBadge: "Rewards",
    rewardsCount: "3.5K+ join the smiles",
    rewardsText:
      "Maintain your preventive care streak and unlock priority checkup slots and whitening care perks.",
    chartMetric: "98%",
    chartLabel: "Reliable Oral Health Diagnostics"
  },

  // --------------------------------------------------------------------------
  // 10. SERVICES (for WhatsApp & Quick Booking)
  // --------------------------------------------------------------------------
  services: [
    {
      title: "Teeth Whitening",
      description: "Sensitivity-safe clinical whitening for natural brightness.",
      startingPrice: "From ₹4,500"
    },
    {
      title: "Dental Implants",
      description: "Digitally planned titanium implants built for natural bite strength.",
      startingPrice: "From ₹22,000"
    },
    {
      title: "Root Canal",
      description: "Single-sitting rotary endodontics with gentle local anesthesia.",
      startingPrice: "From ₹3,500"
    },
    {
      title: "Braces & Aligners",
      description: "Clear aligners and ceramic braces tailored to your smile.",
      startingPrice: "From ₹28,000"
    },
    {
      title: "Smile Design",
      description: "Custom veneers and bonding crafted to facial harmony.",
      startingPrice: "From ₹8,000"
    },
    {
      title: "Kids Dentistry",
      description: "Unhurried, friendly preventive care for growing smiles.",
      startingPrice: "From ₹600"
    }
  ],

  // --------------------------------------------------------------------------
  // 11. TESTIMONIALS (Word-Contrast Reveal Carousel)
  // --------------------------------------------------------------------------
  testimonials: [
    {
      name: "Meera Krishnan",
      role: "Root Canal Patient",
      quote:
        "We experienced personalized dental treatment with modern technology and gentle care ensuring a healthy confident smile from day one."
    },
    {
      name: "Faisal Rahman",
      role: "Whitening & Checkup",
      quote:
        "Spotless clinic, zero waiting time, and clear digital scans before we started. Every visit feels calm and transparent."
    },
    {
      name: "Lakshmi Menon",
      role: "Pediatric Visit",
      quote:
        "My son actually looks forward to his 6-month checkup now. The care team is warm, patient, and gentle."
    }
  ],

  // --------------------------------------------------------------------------
  // 12. OUR INSIGHTS (3-Card Editorial Grid)
  // --------------------------------------------------------------------------
  insightsHeadline:
    "Advanced Dental Care Ensures Precision Comfort And Long Lasting Healthy Smiles.",
  insights: [
    {
      tag: "Dental Health",
      author: "Dr. Anjali Nair",
      readTime: "5 Min read",
      date: "Clinic Guide",
      title: "Professional Cleaning vs. Regular Brushing",
      summary:
        "Why ultrasonic scaling every six months reaches plaque below the gumline that daily brushing leaves behind."
    },
    {
      tag: "Dental Health",
      author: "Dr. Anjali Nair",
      readTime: "4 Min read",
      date: "Care Tips",
      title: "Important signs that indicate it's time to visit dentist",
      summary:
        "From subtle cold sensitivity to bleeding gums—early checks keep treatments fast, simple, and conservative."
    },
    {
      tag: "Dental Health",
      author: "Dr. Anjali Nair",
      readTime: "6 Min read",
      date: "Modern Care",
      title: "How Digital 3D Scans Make Root Canals Calm & Predictable",
      summary:
        "Seeing exact root anatomy on screen before treatment eliminates guesswork and shortens chairside time."
    }
  ],

  // --------------------------------------------------------------------------
  // 13. IMAGES (paths relative to /public/images)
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
  // 14. SEO & METADATA
  // --------------------------------------------------------------------------
  seo: {
    title: "Smile Dental | Gentle Modern Dentistry in Kasaragod",
    description:
      "Visit Dr. Anjali Nair at Smile Dental, Kasaragod for gentle checkups, painless root canals, implants, aligners, and modern preventive care.",
    ogImage: "/images/hero-closeup.webp",
    canonicalUrl: "https://smiledentalcare.example/"
  },

  // --------------------------------------------------------------------------
  // 15. ANIMATION TOGGLES
  // --------------------------------------------------------------------------
  animation: {
    enableBlur: true,
    enableSmoothScroll: true,
    liteMode: "auto"
  }
};

export default siteConfig;
