import type { LibSQLDatabase } from "drizzle-orm/libsql";
import { count } from "drizzle-orm";
import * as schema from "./schema";

const { graduates, portfolioItems, inquiries } = schema;

export async function seedDatabaseIfEmpty(
  db: LibSQLDatabase<typeof schema>
): Promise<boolean> {
  const existing = await db.select({ total: count() }).from(graduates);
  if ((existing[0]?.total ?? 0) > 0) {
    return false;
  }

  const insertedGrads = await db
    .insert(graduates)
    .values([
      {
        slug: "youssef-tarek",
        nameEn: "Youssef Tarek",
        nameAr: "يوسف طارق",
        roleEn: "Performance Marketer & Reel Director",
        roleAr: "مسوّق أداء ومخرج ريلز",
        bioEn:
          "Performance marketing strategist & short-form video creator driving high-ROAS Meta campaigns and viral commercial reels for Egyptian lifestyle brands.",
        bioAr:
          "استراتيجي تسويق أداء وصانع فيديوهات قصيرة، متخصص في بناء حملات ميتا عالية العائد وتصوير ريلز تجارية للبراندات المصرية.",
        avatarUrl:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=640&q=80",
        tracks: JSON.stringify(["marketing", "reel_making"]),
        cohort: "Cohort 04 · 2026",
        instagramUrl: "https://www.instagram.com/makido_agency/",
        facebookUrl: "https://www.facebook.com/profile.php?id=61596213402985",
        behanceUrl: "",
        whatsapp: "201030718509",
        isCertified: true,
        isFeatured: true,
        displayOrder: 1,
      },
      {
        slug: "salma-hassan",
        nameEn: "Salma Hassan",
        nameAr: "سلمى حسن",
        roleEn: "Brand & Social Media Designer",
        roleAr: "مصممة هوية بصرية وسوشيال ميديا",
        bioEn:
          "Visual identity and social media art director crafting minimal luxury brand guidelines, packaging, and conversion-focused ad creatives.",
        bioAr:
          "مصممة هويات بصرية وإخراج فني للسوشيال ميديا، متخصصة في تصميم البراندات العصرية والباكدجنج وإعلانات التحويل العالي.",
        avatarUrl:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=640&q=80",
        tracks: JSON.stringify(["graphic_design"]),
        cohort: "Cohort 04 · 2026",
        instagramUrl: "https://www.instagram.com/makido_agency/",
        facebookUrl: "https://www.facebook.com/profile.php?id=61596213402985",
        behanceUrl: "https://www.behance.net/",
        whatsapp: "201030718509",
        isCertified: true,
        isFeatured: true,
        displayOrder: 2,
      },
      {
        slug: "omar-khaled",
        nameEn: "Omar Khaled",
        nameAr: "عمر خالد",
        roleEn: "Media Buyer & Growth Strategist",
        roleAr: "ميديا باير واستراتيجي نمو",
        bioEn:
          "Data-driven Meta media buyer specializing in Egyptian e-commerce funnels, retention offers, and profitable scaling from launch to 6-figure months.",
        bioAr:
          "ميديا باير متخصص في متاجر التجارة الإلكترونية في مصر، وبناء مسارات بيع مربحة ومضاعفة المبيعات على فيسبوك وإنستجرام.",
        avatarUrl:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=640&q=80",
        tracks: JSON.stringify(["marketing"]),
        cohort: "Cohort 03 · 2026",
        instagramUrl: "https://www.instagram.com/makido_agency/",
        facebookUrl: "https://www.facebook.com/profile.php?id=61596213402985",
        behanceUrl: "",
        whatsapp: "201030718509",
        isCertified: true,
        isFeatured: true,
        displayOrder: 3,
      },
      {
        slug: "nour-eldin",
        nameEn: "Nour El-Din",
        nameAr: "نور الدين",
        roleEn: "Commercial Reel Maker & Editor",
        roleAr: "صانع ومونتير ريلز تجارية",
        bioEn:
          "Short-form commercial videographer focused on product lighting, kinetic pacing, and high-retention Instagram & Facebook Reels.",
        bioAr:
          "مصوّر ومونتير فيديوهات قصيرة متخصص في تصوير المنتجات والإضاءة التجارية ومونتاج ريلز إنستجرام وفيسبوك بأعلى معدل مشاهدة.",
        avatarUrl:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=640&q=80",
        tracks: JSON.stringify(["reel_making"]),
        cohort: "Cohort 04 · 2026",
        instagramUrl: "https://www.instagram.com/makido_agency/",
        facebookUrl: "https://www.facebook.com/profile.php?id=61596213402985",
        behanceUrl: "",
        whatsapp: "201030718509",
        isCertified: true,
        isFeatured: true,
        displayOrder: 4,
      },
      {
        slug: "mariam-adel",
        nameEn: "Mariam Adel",
        nameAr: "مريم عادل",
        roleEn: "Visual Identity & Typography Designer",
        roleAr: "مصممة جرافيك وتايبوجرافي",
        bioEn:
          "Editorial graphic designer blending bilingual Arabic-English typography with bold campaign posters for fashion and F&B brands.",
        bioAr:
          "مصممة جرافيك متخصصة في دمج التايبوجرافي العربي والإنجليزي في حملات الأزياء والمطاعم والهويات البصرية المميزة.",
        avatarUrl:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=640&q=80",
        tracks: JSON.stringify(["graphic_design"]),
        cohort: "Cohort 03 · 2026",
        instagramUrl: "https://www.instagram.com/makido_agency/",
        facebookUrl: "https://www.facebook.com/profile.php?id=61596213402985",
        behanceUrl: "https://www.behance.net/",
        whatsapp: "201030718509",
        isCertified: true,
        isFeatured: false,
        displayOrder: 5,
      },
      {
        slug: "karim-nabil",
        nameEn: "Karim Nabil",
        nameAr: "كريم نبيل",
        roleEn: "Digital Marketing & Content Strategist",
        roleAr: "استراتيجي تسويق ومحتوى رقمي",
        bioEn:
          "Full-funnel digital strategist turning brand positioning into repeatable monthly content systems and high-converting lead generation campaigns.",
        bioAr:
          "استراتيجي تسويق رقمي متخصص في تحويل هوية العلامة التجارية إلى منظومة محتوى وحملات جلب عملاء مستمرة.",
        avatarUrl:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=640&q=80",
        tracks: JSON.stringify(["marketing", "graphic_design"]),
        cohort: "Cohort 03 · 2026",
        instagramUrl: "https://www.instagram.com/makido_agency/",
        facebookUrl: "https://www.facebook.com/profile.php?id=61596213402985",
        behanceUrl: "",
        whatsapp: "201030718509",
        isCertified: true,
        isFeatured: false,
        displayOrder: 6,
      },
    ])
    .returning();

  const bySlug = new Map(insertedGrads.map((g) => [g.slug, g.id]));

  await db.insert(portfolioItems).values([
    {
      graduateId: bySlug.get("youssef-tarek")!,
      type: "campaign",
      titleEn: "AURA Skincare — Q4 Launch Campaign",
      titleAr: "حملة إطلاق AURA للعناية بالبشرة",
      descriptionEn:
        "Full-funnel Meta Ads launch campaign combining UGC hook testing and retargeting bundles across Cairo & Delta.",
      descriptionAr:
        "حملة إطلاق متكاملة على ميتا جمعت بين اختبار الفيديوهات القصيرة وإعادة الاستهداف في القاهرة والدلتا.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=80",
      mediaUrl:
        "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1200&q=80",
      mediaResourceType: "image",
      platform: "cloudinary",
      metricsJson: JSON.stringify([
        { label: "ROAS", value: "+3.8x" },
        { label: "Reach", value: "120K" },
      ]),
      displayOrder: 1,
    },
    {
      graduateId: bySlug.get("youssef-tarek")!,
      type: "reel",
      titleEn: "Kairo Brew — Commercial Launch Reel",
      titleAr: "ريل إطلاق كايرو برو — إعلان تجاري",
      descriptionEn:
        "9:16 macro coffee commercial shot and cut for Instagram Reels with 64% 3-second hook retention.",
      descriptionAr:
        "ريل تجاري 9:16 بتصوير ماكرو ومونتاج سريع حقق نسبة احتفاظ عالية على إنستجرام.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80",
      mediaUrl: "https://www.instagram.com/makido_agency/",
      mediaResourceType: "embed",
      platform: "instagram",
      viewsLabel: "45K views",
      displayOrder: 2,
    },
    {
      graduateId: bySlug.get("youssef-tarek")!,
      type: "reel",
      titleEn: "Velo Street — Drop Promo Reel",
      titleAr: "ريل إعلان دروب فيلو ستريت",
      descriptionEn:
        "High-energy streetwear drop teaser filmed on location and edited for Instagram & Facebook Reels.",
      descriptionAr:
        "إعلان سريع لبراند أزياء ستريت وير مصور وممونتج لانتشار سريع على IG و FB.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80",
      mediaUrl: "https://www.facebook.com/profile.php?id=61596213402985",
      mediaResourceType: "embed",
      platform: "facebook",
      viewsLabel: "82K views",
      displayOrder: 3,
    },
    {
      graduateId: bySlug.get("salma-hassan")!,
      type: "design",
      titleEn: "NOIR Studio — Luxury Brand Identity",
      titleAr: "هوية بصرية فخمة — NOIR Studio",
      descriptionEn:
        "Complete visual system including monogram, editorial stationery, packaging boxes, and social grid.",
      descriptionAr:
        "نظام هوية بصرية كامل شمل الشعار، المطبوعات، علب التغليف، وشبكة السوشيال ميديا.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=900&q=80",
      mediaUrl:
        "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=80",
      mediaResourceType: "image",
      platform: "cloudinary",
      displayOrder: 1,
    },
    {
      graduateId: bySlug.get("salma-hassan")!,
      type: "design",
      titleEn: "Pulse Drop — Social Media Campaign Posters",
      titleAr: "تصاميم حملة سوشيال ميديا — Pulse Drop",
      descriptionEn:
        "Bold Swiss-inspired social media carousel and paid ad visuals built for Instagram feed & stories.",
      descriptionAr:
        "سلسلة بوسترات وكاروسيل سوشيال ميديا بطابع عصري مصممة لإعلانات إنستجرام وفيسبوك.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80",
      mediaUrl:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80",
      mediaResourceType: "image",
      platform: "instagram",
      displayOrder: 2,
    },
    {
      graduateId: bySlug.get("salma-hassan")!,
      type: "design",
      titleEn: "Roast Craft — Specialty Coffee Packaging",
      titleAr: "تصميم باكدجنج قهوة مختصة — Roast Craft",
      descriptionEn:
        "Minimal packaging suite and launch announcements tailored for Egyptian boutique cafes.",
      descriptionAr:
        "تصميم عبوات وتغليف عصري متكامل لعلامة قهوة مختصة في السوق المصري.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=80",
      mediaUrl:
        "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1200&q=80",
      mediaResourceType: "image",
      platform: "cloudinary",
      displayOrder: 3,
    },
    {
      graduateId: bySlug.get("omar-khaled")!,
      type: "campaign",
      titleEn: "SAVVY Winter Drop — Meta Scaling Funnel",
      titleAr: "حملة مضاعفة مبيعات دروب شتوي على ميتا",
      descriptionEn:
        "Restructured Broad + Advantage+ Shopping campaigns with bundle upsells reducing CPA by 38%.",
      descriptionAr:
        "إعادة هيكلة حملات ميتا مع عروض الباندل مما خفّض تكلفة الطلب بنسبة 38% وزاد متوسط السلة.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      mediaUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      mediaResourceType: "image",
      platform: "facebook",
      metricsJson: JSON.stringify([
        { label: "ROAS", value: "4.2x" },
        { label: "CPA Drop", value: "-38%" },
      ]),
      displayOrder: 1,
    },
    {
      graduateId: bySlug.get("omar-khaled")!,
      type: "campaign",
      titleEn: "Nile Fitness — Lead Gen Ads System",
      titleAr: "نظام إعلانات جلب العملاء — Nile Fitness",
      descriptionEn:
        "Generated 640+ qualified WhatsApp & Instant Form leads across Facebook and Instagram in 30 days.",
      descriptionAr:
        "تحقيق أكثر من 640 عميل محتمل مؤهل عبر واتساب وفورم فيسبوك وإنستجرام خلال 30 يوم.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      mediaUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      mediaResourceType: "image",
      platform: "instagram",
      metricsJson: JSON.stringify([
        { label: "Leads", value: "640+" },
        { label: "CPL", value: "18 EGP" },
      ]),
      displayOrder: 2,
    },
    {
      graduateId: bySlug.get("nour-eldin")!,
      type: "reel",
      titleEn: "Velvet Oud — Perfume Product Reel",
      titleAr: "ريل تصوير عطر فاخر — Velvet Oud",
      descriptionEn:
        "Moody studio lighting and precision speed-ramps crafted for luxury fragrance ads on IG Reels.",
      descriptionAr:
        "تصوير استوديو بإضاءة درامية ومونتاج إيقاعي مخصص لإعلانات العطور الفاخرة على إنستجرام.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80",
      mediaUrl: "https://www.instagram.com/makido_agency/",
      mediaResourceType: "embed",
      platform: "instagram",
      viewsLabel: "110K views",
      displayOrder: 1,
    },
    {
      graduateId: bySlug.get("nour-eldin")!,
      type: "reel",
      titleEn: "Cairo Fashion Week — Backstage Reel",
      titleAr: "ريل كواليس عرض أزياء القاهرة",
      descriptionEn:
        "Fast-cut storytelling reel highlighting garment details, transitions, and sound design.",
      descriptionAr:
        "ريل سرد بصري سريع يبرز تفاصيل التصميم مع انتقالات احترافية وهندسة صوتية.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=80",
      mediaUrl: "https://www.facebook.com/profile.php?id=61596213402985",
      mediaResourceType: "embed",
      platform: "facebook",
      viewsLabel: "67K views",
      displayOrder: 2,
    },
    {
      graduateId: bySlug.get("mariam-adel")!,
      type: "design",
      titleEn: "Qahwa Modern — Arabic Typography Series",
      titleAr: "سلسلة تايبوجرافي عربي — قهوة مودرن",
      descriptionEn:
        "Bilingual poster & menu design system celebrating contemporary Egyptian editorial typography.",
      descriptionAr:
        "نظام تصميم بوسترات ومنيو ثنائي اللغة يبرز جمال الخط العربي المعاصر.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80",
      mediaUrl:
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
      mediaResourceType: "image",
      platform: "cloudinary",
      displayOrder: 1,
    },
    {
      graduateId: bySlug.get("karim-nabil")!,
      type: "campaign",
      titleEn: "Urban Bites — Social Relaunch Strategy",
      titleAr: "استراتيجية إعادة إطلاق Urban Bites",
      descriptionEn:
        "30-day content & paid awareness blueprint increasing Instagram engagement by 240%.",
      descriptionAr:
        "خطة محتوى وحملات وعي لمدة 30 يوم رفعت التفاعل على إنستجرام بنسبة 240%.",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80",
      mediaUrl:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
      mediaResourceType: "image",
      platform: "facebook",
      metricsJson: JSON.stringify([
        { label: "Engagement", value: "+240%" },
        { label: "Orders", value: "+95%" },
      ]),
      displayOrder: 1,
    },
  ]);

  await db.insert(inquiries).values([
    {
      kind: "course_booking",
      fullName: "Ahmed Samy",
      phone: "+20 101 234 5678",
      email: "ahmed.samy@example.com",
      trackOrService: "Reel Making",
      notes: "Interested in the next studio cohort starting next month.",
      status: "new",
    },
    {
      kind: "agency_service",
      fullName: "Laila Mansour",
      phone: "+20 112 987 6543",
      email: "laila@boutique-eg.com",
      trackOrService: "Social media & Reels",
      notes: "Looking for monthly reels production + Meta ads for our fashion brand.",
      status: "contacted",
    },
  ]);

  return true;
}
