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
    burgundyBright: "#8A2536",
    crimson: "#D63B55",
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
  number: string;
  accent: string;
  pillEn: string;
  pillAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  deliverablesEn: string[];
  deliverablesAr: string[];
  metricLabelEn: string;
  metricLabelAr: string;
  metricValue: string;
  href?: string;
  isAcademy?: boolean;
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    key: "social_media",
    number: "01",
    accent: "#B82942",
    pillEn: "Social Media",
    pillAr: "إدارة السوشيال ميديا",
    titleEn: "Social Media Management",
    titleAr: "إدارة حسابات السوشيال ميديا",
    descEn:
      "Monthly content calendars, visual consistency, community management, and growth systems built for Instagram & Facebook.",
    descAr:
      "خطط محتوى شهرية متكاملة، هوية بصرية موحدة، إدارة التفاعل، واستراتيجية نمو مستمرة لحساباتك على إنستجرام وفيسبوك.",
    deliverablesEn: ["Monthly Content Calendar", "Copywriting & Moderation", "Monthly Growth Reports"],
    deliverablesAr: ["خطة محتوى شهرية", "كتابة محتوى وإدارة صفحات", "تقارير أداء شهرية"],
    metricLabelEn: "Avg Engagement Lift",
    metricLabelAr: "متوسط نمو التفاعل",
    metricValue: "+240%",
  },
  {
    key: "reels",
    number: "02",
    accent: "#D63B55",
    pillEn: "Reels Production",
    pillAr: "إنتاج الريلز",
    titleEn: "Commercial Reels Production",
    titleAr: "إنتاج وتصوير الريلز التجارية",
    descEn:
      "End-to-end hook scripting, studio or on-location 9:16 shooting, lighting, and dynamic editing crafted for organic & paid reach.",
    descAr:
      "من الفكرة والسكريبت للتصوير والإضاءة والمونتاج الاحترافي — ريلز 9:16 مصممة خصيصاً لانتشار سريع ومبيعات أعلى.",
    deliverablesEn: ["Hook Scripting & Concept", "4K Vertical Shooting", "Color Grading & Sound"],
    deliverablesAr: ["الفكرة وكتابة الهوكس", "تصوير رأسي بجودة عالية", "تلوين ومونتاج وهندسة صوتية"],
    metricLabelEn: "Organic & Paid Views",
    metricLabelAr: "مشاهدات موثّقة",
    metricValue: "2.4M+",
  },
  {
    key: "branding",
    number: "03",
    accent: "#A3325C",
    pillEn: "Branding",
    pillAr: "الهوية البصرية",
    titleEn: "Branding & Visual Identity",
    titleAr: "بناء العلامة والهوية البصرية",
    descEn:
      "Distinctive logos, brand books, packaging systems, and cohesive visual direction that position your business above competitors.",
    descAr:
      "تصميم اللوجو، دليل الهوية البصرية الكامل، الباكدجنج، وبناء صورة ذهنية فخمة تميز براندك وسط المنافسين.",
    deliverablesEn: ["Logo & Brand Book", "Packaging & Print", "Social Art Direction"],
    deliverablesAr: ["اللوجو ودليل الهوية", "تصميم المطبوعات والباكدجنج", "نظام الإخراج البصري"],
    metricLabelEn: "Brands Positioned",
    metricLabelAr: "براندات وهويات",
    metricValue: "45+",
  },
  {
    key: "advertising",
    number: "04",
    accent: "#C9523D",
    pillEn: "Performance Ads",
    pillAr: "الحملات الإعلانية",
    titleEn: "Performance Advertising",
    titleAr: "إدارة الحملات الإعلانية الممولة",
    descEn:
      "ROI-focused Meta ad campaigns engineered to lower customer acquisition cost and turn attention into measurable sales.",
    descAr:
      "حملات ميتا إعلانية مبنية على الأرقام والنتائج لخفض تكلفة العميل وتحويل المشاهدات لمبيعات حقيقية وقابلة للتوسع.",
    deliverablesEn: ["Meta Ads Media Buying", "Pixel & Funnel Tracking", "Creative A/B Testing"],
    deliverablesAr: ["إدارة ومضاعفة إعلانات ميتا", "تجهيز مسار التحويل والبيكسل", "اختبار وتطوير الإعلانات"],
    metricLabelEn: "Target Ad Return",
    metricLabelAr: "عائد الإعلانات",
    metricValue: "4.2x",
  },
  {
    key: "academy",
    number: "05",
    accent: "#C98A4B",
    pillEn: "Academy & Courses",
    pillAr: "التدريب والكورسات",
    titleEn: "MAKIDO Academy & Courses",
    titleAr: "أكاديمية ماكيدو للتدريب والكورسات",
    descEn:
      "Hands-on agency training in Marketing, Graphic Design, and Reel Making — graduating certified talent with verified client-ready portfolios.",
    descAr:
      "تدريب عملي بمستوى الوكالة في التسويق، الجرافيك، وصناعة الريلز — نُخرّج مواهب معتمدة ببورتفوليو حقيقي جاهز لسوق العمل.",
    deliverablesEn: ["Marketing, Design & Reels Tracks", "Certified Graduate Portfolios", "Verified Graduate Reviews"],
    deliverablesAr: ["3 مسارات: تسويق وجرافيك وريلز", "بورتفوليو معتمد لكل خريج", "تجارب وفيدباك الخريجين"],
    metricLabelEn: "Core Practical Tracks",
    metricLabelAr: "مسارات تدريب عملية",
    metricValue: "03",
    href: "/academy",
    isAcademy: true,
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    titleEn: "Discovery & Audit",
    titleAr: "فهم البيزنس والتحليل",
    descEn: "We dissect your business sector, competitors, offer, and audience before shooting a single frame.",
    descAr: "نفهم مجالك ومنافسيك وجمهورك ونحدد زاوية البيع الأقوى قبل ما نصوّر ثانية واحدة.",
  },
  {
    num: "02",
    titleEn: "Creative & Strategy",
    titleAr: "الفكرة وخطة المحتوى",
    descEn: "Scripts, visual direction, and ad angles engineered specifically for your industry's buying triggers.",
    descAr: "كتابة سكريبتات وهوكس وإخراج فني وزوايا إعلانية مصممة خصيصاً لعميل مجالك.",
  },
  {
    num: "03",
    titleEn: "Studio & Production",
    titleAr: "التصوير والإنتاج الاحترافي",
    descEn: "High-craft 9:16 reels, commercial photography, and scroll-stopping ad designs delivered fast.",
    descAr: "تصوير ريلز 9:16 وإضاءة ومونتاج وتصاميم إعلانية جاهزة تخطف العين من أول ثانية.",
  },
  {
    num: "04",
    titleEn: "Launch & Scale",
    titleAr: "الإطلاق ومضاعفة النتائج",
    descEn: "Media buying, live optimization, and transparent reporting focused on real leads and revenue.",
    descAr: "إطلاق الحملات، تحسين مستمر بالأرقام، وتقارير واضحة تركّز على المبيعات الحقيقية.",
  },
] as const;

export function buildWhatsAppLink(message: string, phone: string = MAKIDO_BRAND.whatsappNumber): string {
  const digits = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
