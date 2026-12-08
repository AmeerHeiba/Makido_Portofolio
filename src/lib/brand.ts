export const MAKIDO_BRAND = {
  name: "MAKIDO",
  taglineEn: "Marketing And Advertising Agency",
  taglineAr: "وكالة تسويق وإعلان وأكاديمية تدريب",
  sloganEn: "your brand deserves to be seen",
  sloganAr: "علامتك التجارية تستحق أن تُرى",
  phoneDisplay: "+20 10 30718509",
  whatsappNumber: "201030718509",
  whatsappUrl: "https://wa.me/201030718509",
  email: "makidoagency@gmail.com",
  instagramUrl: "https://www.instagram.com/makido_agency/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61596213402985",
  colors: {
    burgundy: "#5A1823",
    black: "#0A0506",
    silver: "#9AA3A8",
    white: "#F6F3EE",
  },
} as const;

export type TrackKey = "marketing" | "graphic_design" | "reel_making";

export interface TrackDefinition {
  key: TrackKey;
  number: string;
  titleEn: string;
  titleAr: string;
  shortEn: string;
  shortAr: string;
  descEn: string;
  descAr: string;
  durationEn: string;
  durationAr: string;
  outcomesEn: string[];
  outcomesAr: string[];
}

export const MAKIDO_TRACKS: TrackDefinition[] = [
  {
    key: "marketing",
    number: "01",
    titleEn: "Marketing",
    titleAr: "التسويق الرقمي",
    shortEn: "Campaigns, Media Buying & Brand Strategy",
    shortAr: "الحملات الإعلانية، الميديا بايينج واستراتيجية العلامات",
    descEn:
      "Master Meta Ads, audience targeting, funnel optimization, and measurable campaign reporting with live Egyptian market case studies.",
    descAr:
      "إتقان إعلانات ميتا، الاستهداف الاحترافي، تحسين مسارات البيع، وقراءة الأرقام والـ ROAS على مشاريع حقيقية في السوق المصري.",
    durationEn: "6 Weeks · Practical Portfolio",
    durationAr: "6 أسابيع · تطبيق عملي وبورتفوليو",
    outcomesEn: ["Meta Ads & Scaling", "Brand Positioning", "Real ROAS Case Studies"],
    outcomesAr: ["إدارة وتكبير حملات ميتا", "بناء استراتيجية البراند", "دراسات حالة بأرقام حقيقية"],
  },
  {
    key: "graphic_design",
    number: "02",
    titleEn: "Graphic Design",
    titleAr: "تصميم الجرافيك",
    shortEn: "Visual Identity & Social Media Design",
    shortAr: "الهوية البصرية وتصاميم السوشيال ميديا الاحترافية",
    descEn:
      "Design scroll-stopping social campaigns, brand identities, typography systems, and agency-ready art direction.",
    descAr:
      "تصميم حملات سوشيال ميديا جذابة، بناء الهويات البصرية الكاملة، أنظمة التايبوجرافي، والإخراج الفني بمستوى الوكالات.",
    durationEn: "6 Weeks · Agency Briefs",
    durationAr: "6 أسابيع · مشاريع وكالة حقيقية",
    outcomesEn: ["Social Media Campaigns", "Brand Identity Systems", "Art Direction & Layout"],
    outcomesAr: ["تصاميم السوشيال ميديا", "الهوية البصرية الكاملة", "الإخراج الفني والـ Layout"],
  },
  {
    key: "reel_making",
    number: "03",
    titleEn: "Reel Making",
    titleAr: "صناعة الريلز",
    shortEn: "Short-Form Video Production & Editing",
    shortAr: "تصوير وإخراج ومونتاج الفيديوهات القصيرة 9:16",
    descEn:
      "Plan viral hooks, shoot cinematic commercial 9:16 reels, light products, and edit high-retention videos for Instagram & Facebook.",
    descAr:
      "كتابة الهوكس الجذابة، تصوير الريلز التجارية بجودة سينمائية 9:16، الإضاءة الاحترافية، ومونتاج سريع يحقق أعلى مشاهدات على IG و FB.",
    durationEn: "5 Weeks · Studio Shoots",
    durationAr: "5 أسابيع · تصوير عملي بالاستوديو",
    outcomesEn: ["Viral Hook Scripting", "Commercial 9:16 Shooting", "Fast-Paced Reels Editing"],
    outcomesAr: ["كتابة سكريبت وهوكس", "تصوير وإضاءة ريلز تجارية", "مونتاج سريع لإنستجرام وفيسبوك"],
  },
];

export interface AgencyService {
  key: string;
  pillEn: string;
  pillAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  deliverablesEn: string[];
  deliverablesAr: string[];
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    key: "social_media",
    pillEn: "Social media",
    pillAr: "إدارة السوشيال ميديا",
    titleEn: "Social Media Management",
    titleAr: "إدارة حسابات السوشيال ميديا",
    descEn:
      "Full monthly content calendars, visual consistency, community management, and growth strategy across Instagram & Facebook.",
    descAr:
      "خطط محتوى شهرية متكاملة، هوية بصرية موحدة، إدارة التفاعل، واستراتيجية نمو مستمرة لحساباتك على إنستجرام وفيسبوك.",
    deliverablesEn: ["Monthly Content Strategy", "Copywriting & Moderation", "Performance Reporting"],
    deliverablesAr: ["خطة محتوى شهرية", "كتابة محتوى وإدارة صفحات", "تقارير أداء شهرية"],
  },
  {
    key: "branding",
    pillEn: "Branding",
    pillAr: "الهوية البصرية",
    titleEn: "Branding & Visual Identity",
    titleAr: "بناء العلامة والهوية البصرية",
    descEn:
      "Memorable logos, brand books, packaging systems, and cohesive visual worlds built to position your business as a category leader.",
    descAr:
      "تصميم اللوجو، دليل الهوية البصرية الكامل، الباكدجنج، وبناء صورة ذهنية فخمة تميز براندك وسط المنافسين.",
    deliverablesEn: ["Logo & Brand Guidelines", "Packaging & Stationery", "Art Direction System"],
    deliverablesAr: ["اللوجو ودليل الهوية", "تصميم المطبوعات والباكدجنج", "نظام الإخراج البصري"],
  },
  {
    key: "advertising",
    pillEn: "Advertising",
    pillAr: "الحملات الإعلانية",
    titleEn: "Performance Advertising",
    titleAr: "إدارة الحملات الإعلانية الممولة",
    descEn:
      "ROI-focused Meta & multi-channel ad campaigns engineered to lower acquisition costs and turn attention into measurable sales.",
    descAr:
      "حملات ميتا إعلانية مبنية على الأرقام والنتائج لخفض تكلفة العميل وتحويل المشاهدات لمبيعات حقيقية وقابلة للتوسع.",
    deliverablesEn: ["Meta Ads Media Buying", "Conversion Funnel Setup", "Creative A/B Testing"],
    deliverablesAr: ["إدارة ومضاعفة إعلانات ميتا", "تجهيز مسار التحويل والبيكسل", "اختبار وتطوير الإعلانات"],
  },
  {
    key: "reels",
    pillEn: "Reels",
    pillAr: "إنتاج الريلز",
    titleEn: "Commercial Reels Production",
    titleAr: "إنتاج وتصوير الريلز التجارية",
    descEn:
      "End-to-end scripting, studio or on-location shooting, lighting, and dynamic editing crafted specifically for Instagram & Facebook reach.",
    descAr:
      "من الفكرة والسكريبت للتصوير والإضاءة والمونتاج الاحترافي — ريلز مصممة خصيصاً لانتشار سريع ومبيعات أعلى على IG و FB.",
    deliverablesEn: ["Concept & Scriptwriting", "4K Vertical Shooting", "Color Grading & Sound Design"],
    deliverablesAr: ["الفكرة وكتابة السكريبت", "تصوير رأسي بجودة عالية", "تلوين ومونتاج وهندسة صوتية"],
  },
];

export function buildWhatsAppLink(message: string, phone: string = MAKIDO_BRAND.whatsappNumber): string {
  const digits = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
