export type PageId =
  | "home"
  | "services"
  | "portfolio"
  | "gallery"
  | "contact"
  | "terms"
  | "legal";

export type AuditGoal = "leads" | "sales" | "seo" | "social";

export interface AuditContext {
  brand: string;
  url: string;
  goalLabel: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  accentColor: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  selectValue: string;
  ctaLabel: string;
}

export interface CaseStudy {
  id: string;
  category: "ads" | "seo" | "social";
  industry: string;
  duration: string;
  headline: string;
  summary: string;
  metrics: { label: string; value: string; highlight?: boolean }[];
  quote: string;
  author: string;
}

export interface GalleryItem {
  id: string;
  category: "ad-creative" | "web-ui" | "social-post";
  typeLabel: string;
  title: string;
  meta: string;
  lightboxTitle: string;
  lightboxSubtitle: string;
  accentFrom: string;
  accentTo: string;
  highlightStat: string;
}

export const AGENCY_CONTACT = {
  email: "hello@shivaygrowthstudio.in",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210",
  location: "2nd Floor, Growth Hub, India (Serving Clients Worldwide)",
  hours: "Mon – Sat: 10:00 AM – 7:00 PM IST",
};

export const HERO_STATS = [
  { value: "180+", label: "Brands Scaled" },
  { value: "4.2x", label: "Average Ad ROAS" },
  { value: "₹12Cr+", label: "Client Revenue Generated" },
  { value: "97%", label: "Client Satisfaction" },
];

export const WHY_PARTNER_PILLARS = [
  {
    number: "01",
    title: "100% Data & ROI Focused",
    description:
      "हर रुपये का पूरा हिसाब। हम लाइव डैशबोर्ड और साप्ताहिक रिपोर्ट्स के ज़रिए साफ़ दिखाते हैं कि कितनी लीड्स और सेल्स आईं।",
    metric: "Weekly Live Attribution",
  },
  {
    number: "02",
    title: "Custom Growth Blueprint",
    description:
      "कोई कॉपी-पेस्ट प्लान नहीं। हम पहले आपके बिज़नेस और कॉम्पिटिटर्स का गहरा ऑडिट करते हैं, फिर आपके लिए खास स्ट्रैटेजी बनाते हैं।",
    metric: "Competitor & Funnel Audit",
  },
  {
    number: "03",
    title: "Dedicated Growth Manager",
    description:
      "आपको एक पर्सनल अकाउंट मैनेजर मिलता है जो WhatsApp और कॉल पर आपके हर सवाल और कैंपेन अपडेट के लिए उपलब्ध रहता है।",
    metric: "Direct WhatsApp & Call Access",
  },
];

export const FAQS = [
  {
    question: "रिज़ल्ट्स दिखने में कितना समय लगता है?",
    answer:
      "Meta (Facebook/Instagram) और Google Ads से पहले 48 से 72 घंटों में ही लीड्स और ट्रैफ़िक आना शुरू हो जाता है। जबकि SEO और ऑर्गेनिक ब्रांड ग्रोथ में मज़बूत रैंकिंग के लिए 2 से 3 महीने का समय लगता है।",
  },
  {
    question: "Free Knowledge-Based Audit में क्या-क्या मिलता है?",
    answer:
      "इसमें हम आपकी वेबसाइट की स्पीड, SEO कमियों, सोशल मीडिया प्रोफाइल की एंगेजमेंट, और आपके टॉप 3 कॉम्पिटिटर्स की एड स्ट्रैटेजी का पूरा एनालिसिस करके आपको एक कस्टम ग्रोथ रोडमैप देते हैं—बिल्कुल मुफ्त!",
  },
  {
    question: "क्या छोटे बिज़नेस या स्टार्टअप्स के लिए भी प्लान्स हैं?",
    answer:
      "जी हाँ! हमारे पास लोकल बिज़नेस और नए स्टार्टअप्स के लिए बेहद किफायती 'Starter Plan' उपलब्ध है, जिसे आप Services पेज पर देख सकते हैं।",
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: "01",
    id: "Performance Marketing (Ads)",
    title: "Performance Marketing (Meta & Google Ads)",
    description:
      "हाई-इंटेंट कस्टमर्स को टारगेट करके कम से कम लागत (CPL) में क्वालिटी लीड्स और ई-कॉमर्स सेल्स जेनरेट करें।",
    deliverables: [
      "Facebook & Instagram Lead/Sales Ads",
      "Google Search, Display & YouTube Ads",
      "Pixel Setup & Retargeting Funnels",
    ],
    accentColor: "text-amber-400",
  },
  {
    number: "02",
    id: "Local & National SEO",
    title: "Local & National SEO",
    description:
      "Google सर्च के पहले पेज पर रैंक करें और बिना बार-बार ऐड्स पर पैसे खर्च किए लगातार फ्री ऑर्गेनिक कस्टमर्स पाएं।",
    deliverables: [
      "On-Page & Technical Website SEO",
      "High-Authority Backlink Building",
      "Google My Business (GMB) Local Ranking",
    ],
    accentColor: "text-emerald-400",
  },
  {
    number: "03",
    id: "Social Media & Reels Growth",
    title: "Social Media & Reels Growth",
    description:
      "ट्रेंडिंग रील्स, आकर्षक ग्राफ़िक्स और स्टोरीटेलिंग के ज़रिए आपके ब्रांड को सोशल मीडिया पर एक भरोसेमंद पहचान दिलाना।",
    deliverables: [
      "Viral Reels Scripting & Editing",
      "Monthly Content Calendar & Posting",
      "Profile Optimization & DM Growth",
    ],
    accentColor: "text-indigo-400",
  },
  {
    number: "04",
    id: "Web Design & Landing Pages",
    title: "High-Converting Web Design",
    description:
      "सुपर-फास्ट, मोबाइल-फ्रेंडली बिज़नेस वेबसाइट्स, ई-कॉमर्स स्टोर्स और लैंडिंग पेजेस जो विज़िटर्स को बायर में बदल दें।",
    deliverables: [
      "Custom Business & Portfolio Websites",
      "Shopify / WooCommerce E-Commerce Stores",
      "High-Speed Ad Landing Pages",
    ],
    accentColor: "text-sky-400",
  },
  {
    number: "05",
    id: "WhatsApp & CRM Automation",
    title: "WhatsApp & CRM Automation",
    description:
      "हर लीड को तुरंत ऑटोमैटिक व्हाट्सएप मैसेज, फॉलो-अप और चैटबॉट के ज़रिए क्लोज़ करने का आधुनिक सिस्टम।",
    deliverables: [
      "Official WhatsApp API & Chatbot Setup",
      "Automated Lead Follow-up Sequences",
      "Email Marketing & Abandoned Cart Recovery",
    ],
    accentColor: "text-emerald-400",
  },
  {
    number: "06",
    id: "YouTube & Video Production",
    title: "YouTube & Brand Video Production",
    description:
      "प्रोफेशनल वीडियो एडिटिंग, थंबनेल डिज़ाइन और YouTube चैनल ग्रोथ मैनेजमेंट जिससे आपकी अथॉरिटी बढ़े।",
    deliverables: [
      "High-Retention YouTube & Ad Video Editing",
      "Click-Worthy Thumbnail Designing",
      "Complete Channel SEO & Monetization Strategy",
    ],
    accentColor: "text-amber-400",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter Plan",
    price: "₹14,999",
    period: "/ month",
    tagline: "लोकल बिज़नेस और नए स्टार्टअप्स के लिए बेस्ट।",
    features: [
      "12 Social Media Posts + 4 Reels",
      "Meta (FB/IG) Lead Generation Ads",
      "Google My Business Optimization",
      "Bi-Weekly Performance Report",
    ],
    selectValue: "Starter Plan (₹14,999/mo)",
    ctaLabel: "Choose Starter",
  },
  {
    name: "Growth Accelerator",
    price: "₹29,999",
    period: "/ month",
    tagline: "तेज़ी से लीड्स और सेल्स स्केल करने वाले ब्रांड्स के लिए।",
    popular: true,
    features: [
      "16 Posts + 8 High-Retention Reels",
      "Meta Ads + Google Search Ads",
      "High-Converting Landing Page Included",
      "Complete On-Page & Local SEO",
      "Weekly Strategy Call + Live Dashboard",
    ],
    selectValue: "Growth Accelerator Plan (₹29,999/mo)",
    ctaLabel: "Choose Growth Plan",
  },
  {
    name: "Brand Dominance",
    price: "₹54,999",
    period: "/ month",
    tagline: "E-Commerce और एस्टैब्लिश्ड कंपनियों के लिए फुल-स्टैक टीम।",
    features: [
      "25 Posts + 15 Reels + YouTube Videos",
      "Multi-Channel Ads (Meta, Google, YT)",
      "WhatsApp & Email Automation Funnel",
      "Full National SEO & PR Backlinks",
      "Dedicated Senior Growth Strategist",
    ],
    selectValue: "Brand Dominance Plan (₹54,999/mo)",
    ctaLabel: "Choose Scale Plan",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-fashion",
    category: "ads",
    industry: "E-Commerce Fashion Brand",
    duration: "90 Days",
    headline: "Scaled Monthly Revenue from ₹1.8L to ₹9.4L",
    summary:
      "हमने इनके Shopify स्टोर की स्पीड ऑप्टिमाइज़ की और हाई-कन्वर्टिंग UGC वीडियो ऐड्स के साथ Meta Retargeting फनल चलाया।",
    metrics: [
      { label: "Before", value: "1.4x ROAS" },
      { label: "After", value: "4.8x ROAS", highlight: true },
      { label: "Cost / Purchase", value: "-54% Drop" },
    ],
    quote: "Shivay Growth Studio ने हमारे एड बजट को बर्बाद होने से बचाया और सेल्स 5 गुना कर दी।",
    author: "Aarav Mehta, Founder",
  },
  {
    id: "case-realestate",
    category: "ads",
    industry: "Real Estate Developer",
    duration: "60 Days",
    headline: "Generated 420+ Qualified Site-Visit Leads",
    summary:
      "कस्टम लैंडिंग पेज, OTP वेरिफिकेशन और Google + Meta लीड ऐड्स की मदद से प्रीमियम फ्लैट्स के लिए जेनुइन बायर्स लाए।",
    metrics: [
      { label: "Avg. CPL", value: "₹145 / Lead" },
      { label: "Site Visits", value: "85+ Families", highlight: true },
      { label: "Units Sold", value: "14 Flats" },
    ],
    quote: "पिछली एजेंसियों से सिर्फ फेक लीड्स आती थीं, लेकिन यहाँ से हमें असली साइट विज़िट्स मिलीं।",
    author: "Vikram Singhania, Director",
  },
  {
    id: "case-clinic",
    category: "seo",
    industry: "Dental & Skin Clinic",
    duration: "4 Months",
    headline: "Ranked #1 on Google Maps & Local Search",
    summary:
      "लोकल SEO और Google My Business ऑप्टिमाइज़ेशन के ज़रिए शहर के टॉप 15 कीवर्ड्स पर #1 रैंकिंग हासिल की।",
    metrics: [
      { label: "Monthly Calls", value: "310+ Calls", highlight: true },
      { label: "Organic Traffic", value: "+380% Growth" },
      { label: "Ad Spend", value: "₹0 (Organic)" },
    ],
    quote: "अब हमारे क्लिनिक में रोज़ाना Google सर्च से नए पेशेंट्स के अपॉइंटमेंट आ रहे हैं।",
    author: "Dr. Neha Kapoor",
  },
  {
    id: "case-edtech",
    category: "social",
    industry: "EdTech & Coaching Startup",
    duration: "75 Days",
    headline: "0 to 45K Organic Followers & 1,200+ Course Sales",
    summary:
      "वायरल एजुकेशनल रील्स स्ट्रैटेजी और ऑटोमैटिक WhatsApp वेबिनार फनल बनाकर रिकॉर्ड कोर्स एनरोलमेंट किए।",
    metrics: [
      { label: "Reels Views", value: "4.5M+ Views" },
      { label: "Followers", value: "+45,000", highlight: true },
      { label: "Course Sales", value: "1,240 Students" },
    ],
    quote: "उनकी रील्स स्क्रिप्टिंग और एडिटिंग ने हमें रातों-रात हमारे निश में फेमस कर दिया।",
    author: "Rohan Verma, Educator",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    category: "ad-creative",
    typeLabel: "Ad Creative",
    title: "D2C Fashion Festive Campaign",
    meta: "Meta Ads · 3.8% Click-Through Rate",
    lightboxTitle: "E-Commerce Festive Sale Ad Creative",
    lightboxSubtitle: "Meta Carousel & Story Ad — 5.1x ROAS",
    accentFrom: "#312E81",
    accentTo: "#7C3AED",
    highlightStat: "5.1x ROAS",
  },
  {
    id: "gal-2",
    category: "web-ui",
    typeLabel: "Web Design",
    title: "Real Estate Lead Funnel UI",
    meta: "Web UI/UX · 24% Landing Page Conversion",
    lightboxTitle: "Luxury Real Estate Landing Page UI",
    lightboxSubtitle: "Conversion-Engineered Web Design",
    accentFrom: "#78350F",
    accentTo: "#18181B",
    highlightStat: "24% Conv.",
  },
  {
    id: "gal-3",
    category: "social-post",
    typeLabel: "Social Media",
    title: "FinTech Brand Identity & Posts",
    meta: "Instagram Branding · Viral Reach",
    lightboxTitle: "FinTech Viral Carousel Series",
    lightboxSubtitle: "Instagram Educational Branding — 18K+ Saves",
    accentFrom: "#065F46",
    accentTo: "#0F766E",
    highlightStat: "42K Shares",
  },
  {
    id: "gal-4",
    category: "ad-creative",
    typeLabel: "Ad Creative",
    title: "B2B SaaS Demo Booking Ad",
    meta: "Paid Acquisition · 3.4x Pipeline ROI",
    lightboxTitle: "SaaS Product Explainer Ad",
    lightboxSubtitle: "Google & YouTube Performance Ad",
    accentFrom: "#1E3A8A",
    accentTo: "#4338CA",
    highlightStat: "3.4x Pipeline",
  },
  {
    id: "gal-5",
    category: "web-ui",
    typeLabel: "Web Design",
    title: "D2C Ayurveda E-Commerce Website",
    meta: "Shopify Plus · +42% Average Order Value",
    lightboxTitle: "Wellness & Ayurveda Shopify Store",
    lightboxSubtitle: "Complete E-Commerce Store Redesign",
    accentFrom: "#9A3412",
    accentTo: "#7F1D1D",
    highlightStat: "+42% AOV",
  },
  {
    id: "gal-6",
    category: "social-post",
    typeLabel: "Social Media",
    title: "Hospitality & Cafe Social Growth",
    meta: "Reels Production · Sold-Out Weekends",
    lightboxTitle: "Restaurant & Cafe Reels Campaign",
    lightboxSubtitle: "Local Footfall & Influencer Content",
    accentFrom: "#9F1239",
    accentTo: "#581C87",
    highlightStat: "3.2x Footfall",
  },
];

export const KNOWLEDGE_RECOMMENDATIONS: Record<
  AuditGoal,
  { label: string; steps: { title: string; detail: string }[] }
> = {
  leads: {
    label: "More High-Quality Leads",
    steps: [
      {
        title: "High-Intent Landing Page",
        detail:
          "सीधा होमपेज पर ट्रैफ़िक भेजने के बजाय एक डेडिकेटेड लीड-कैप्चर पेज बनाएं (कन्वर्ज़न 2.5x बढ़ता है)।",
      },
      {
        title: "Meta Lead Form + WhatsApp Automation",
        detail:
          "लीड भरते ही 5 सेकंड में ऑटोमैटिक WhatsApp ब्रोशर और कॉल बुकिंग लिंक भेजें।",
      },
      {
        title: "Google High-Buyer Keywords",
        detail:
          "'Near me' और 'Best service' वाले कीवर्ड्स पर Search Ads चलाकर तुरंत तैयार बायर्स पकड़ें।",
      },
      {
        title: "Retargeting Video Ads",
        detail:
          "जिन लोगों ने आपकी प्रोफाइल देखी पर फॉर्म नहीं भरा, उन्हें टेस्टिमोनियल और केस-स्टडी ऐड्स दिखाएं।",
      },
    ],
  },
  sales: {
    label: "E-Commerce Online Sales",
    steps: [
      {
        title: "Speed & Mobile Checkout Fix",
        detail:
          "वेबसाइट लोड टाइम 2.5 सेकंड से कम रखें और 1-Click Checkout दें ताकि कार्ट ड्रॉप-ऑफ कम हो।",
      },
      {
        title: "UGC Video Hooks",
        detail:
          "पहले 3 सेकंड में प्रॉब्लम-सॉल्यूशन दिखाने वाले वीडियो ऐड्स से ROAS 3x+ करें।",
      },
      {
        title: "Abandoned Cart WhatsApp Recovery",
        detail:
          "चेकआउट छोड़ने वाले कस्टमर्स को 15 मिनट में डिस्काउंट और ट्रस्ट रिमाइंडर भेजें।",
      },
      {
        title: "Catalog & Dynamic Retargeting",
        detail:
          "विज़िटर्स को वही प्रोडक्ट दोबारा दिखाएं जो उन्होंने देखा था, साथ में बंडल ऑफर्स जोड़ें।",
      },
    ],
  },
  seo: {
    label: "Google Top Ranking (SEO)",
    steps: [
      {
        title: "Google My Business (GMB) Dominance",
        detail:
          "लोकल मैप पैक में टॉप 3 में आने के लिए साप्ताहिक पोस्ट, फोटो और कीवर्ड रिव्यूज़ जोड़ें।",
      },
      {
        title: "Core Web Vitals & Technical Fix",
        detail:
          "ब्रोकन लिंक्स, मेटा टैग्स, मोबाइल स्पीड और लोकल स्कीमा मार्कअप ठीक करें।",
      },
      {
        title: "Buyer-Intent Blog Clusters",
        detail:
          "कस्टमर्स के सवालों के जवाब देने वाले हाई-इंटेंट SEO आर्टिकल्स और सर्विस पेजेस पब्लिश करें।",
      },
      {
        title: "High-DA Local Backlinks",
        detail:
          "अपनी इंडस्ट्री की भरोसेमंद वेबसाइट्स और लोकल डायरेक्टरीज़ से क्वालिटी बैकलिंक्स बनाएं।",
      },
    ],
  },
  social: {
    label: "Instagram Followers & Reels",
    steps: [
      {
        title: "3-Second Hook Formula",
        detail:
          "हर रील की शुरुआत किसी चौंकाने वाले तथ्य, विज़ुअल हुक या सीधे सवाल से करें।",
      },
      {
        title: "Authority + Viral Content Mix",
        detail:
          "हफ्ते में 4 एजुकेशनल रील्स और 2 सेव करने योग्य कैरोसेल पोस्ट डालें।",
      },
      {
        title: "Bio & Highlight Funnel",
        detail:
          "बायो में क्लियर ऑफर, सोशल प्रूफ और फ्री ऑडिट/कंसल्टेशन का कॉल-टू-एक्शन लगाएं।",
      },
      {
        title: "Comment-to-DM Automation",
        detail:
          "पोस्ट पर कमेंट करने वालों को ऑटोमैटिक DM में लिंक और लीड मैग्नेट भेजें।",
      },
    ],
  },
};

export const VOICE_PRESETS = [
  { id: "Zephyr", label: "Zephyr", tone: "Warm & Strategist" },
  { id: "Puck", label: "Puck", tone: "Energetic & Crisp" },
  { id: "Kore", label: "Kore", tone: "Calm & Consultative" },
  { id: "Fenrir", label: "Fenrir", tone: "Bold & Direct" },
  { id: "Charon", label: "Charon", tone: "Deep & Executive" },
] as const;

export const CONTACT_SERVICE_OPTIONS = [
  "Complete Digital Marketing",
  "Performance Marketing (Ads)",
  "Local & National SEO",
  "Social Media & Reels Growth",
  "Web Design & Landing Pages",
  "WhatsApp & CRM Automation",
  "YouTube & Video Production",
  "Starter Plan (₹14,999/mo)",
  "Growth Accelerator Plan (₹29,999/mo)",
  "Brand Dominance Plan (₹54,999/mo)",
];
