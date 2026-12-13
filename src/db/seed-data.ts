import type { LibSQLDatabase } from "drizzle-orm/libsql";
import { count, eq } from "drizzle-orm";
import * as schema from "./schema";

const { industries, graduates, portfolioItems, testimonials, inquiries } = schema;

export const DEFAULT_INDUSTRIES = [
  {
    slug: "food-drinks",
    nameEn: "Food & Drinks",
    nameAr: "مطاعم وكافيهات",
    subtitleEn: "Restaurants, Cafes & Cloud Kitchens",
    subtitleAr: "المطاعم، الكافيهات، والكلاود كيتشن",
    coverImageUrl:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80",
    statValue: "+310%",
    statLabelEn: "Orders & Footfall",
    statLabelAr: "نمو الطلبات والزيارات",
    displayOrder: 1,
    isVisible: true,
  },
  {
    slug: "gym-fitness",
    nameEn: "Gym & Fitness",
    nameAr: "الجيم واللياقة",
    subtitleEn: "Gyms, Studios & Coaches",
    subtitleAr: "الجيمات، استوديوهات التمرين، والمدربين",
    coverImageUrl:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
    statValue: "640+",
    statLabelEn: "Monthly Memberships",
    statLabelAr: "اشتراكات جديدة",
    displayOrder: 2,
    isVisible: true,
  },
  {
    slug: "fashion-brands",
    nameEn: "Fashion & Brands",
    nameAr: "براندات الملابس",
    subtitleEn: "Streetwear, Apparel & E-Commerce",
    subtitleAr: "براندات الملابس، الأزياء، والمتاجر الإلكترونية",
    coverImageUrl:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    statValue: "4.2x",
    statLabelEn: "Average Meta ROAS",
    statLabelAr: "متوسط عائد الإعلانات",
    displayOrder: 3,
    isVisible: true,
  },
  {
    slug: "medical-clinics",
    nameEn: "Medical & Clinics",
    nameAr: "العيادات والطب",
    subtitleEn: "Dental, Derma & Medical Centers",
    subtitleAr: "عيادات الأسنان، الجلدية، والمراكز الطبية",
    coverImageUrl:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    statValue: "380+",
    statLabelEn: "Qualified Bookings",
    statLabelAr: "حجوزات مؤكدة",
    displayOrder: 4,
    isVisible: true,
  },
  {
    slug: "factories-b2b",
    nameEn: "Factories & B2B",
    nameAr: "المصانع والشركات",
    subtitleEn: "Manufacturing, Industrial & Corporate",
    subtitleAr: "المصانع، خطوط الإنتاج، والشركات",
    coverImageUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
    statValue: "+185%",
    statLabelEn: "B2B Trade Inquiries",
    statLabelAr: "استفسارات وعقود B2B",
    displayOrder: 5,
    isVisible: true,
  },
  {
    slug: "commercial-promo",
    nameEn: "Commercial Promo",
    nameAr: "برومو وإعلانات",
    subtitleEn: "Product Launches, Events & Brand Films",
    subtitleAr: "إطلاق المنتجات، الفعاليات، والإعلانات التجارية",
    coverImageUrl:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80",
    statValue: "1.8M",
    statLabelEn: "Campaign Views",
    statLabelAr: "مشاهدات الحملات",
    displayOrder: 6,
    isVisible: true,
  },
];

export async function seedV2DefaultsIfEmpty(
  db: LibSQLDatabase<typeof schema>
): Promise<boolean> {
  let didSeed = false;

  // 1. Seed 6 default industries if none exist
  const existingInd = await db.select({ total: count() }).from(industries);
  let indBySlug = new Map<string, number>();

  if ((existingInd[0]?.total ?? 0) === 0) {
    const insertedInds = await db
      .insert(industries)
      .values(DEFAULT_INDUSTRIES)
      .returning({ id: industries.id, slug: industries.slug });
    indBySlug = new Map(insertedInds.map((r) => [r.slug, r.id]));
    didSeed = true;
  } else {
    const allInds = await db
      .select({ id: industries.id, slug: industries.slug })
      .from(industries);
    indBySlug = new Map(allInds.map((r) => [r.slug, r.id]));
  }

  // 2. Seed Agency Works per industry if no agency works exist yet
  const existingAgencyWorks = await db
    .select({ total: count() })
    .from(portfolioItems)
    .where(eq(portfolioItems.ownerType, "agency"));

  if ((existingAgencyWorks[0]?.total ?? 0) === 0 && indBySlug.size > 0) {
    await db.insert(portfolioItems).values([
      {
        graduateId: null,
        industryId: indBySlug.get("food-drinks") ?? null,
        ownerType: "agency",
        clientName: "Kairo Brew",
        type: "reel",
        titleEn: "Kairo Brew — Specialty Coffee Launch Reel",
        titleAr: "كافيه كايرو برو — ريل إطلاق المنيو الجديد",
        descriptionEn:
          "High-tempo 9:16 pour-over & espresso reel engineered for local Cairo Instagram reach.",
        descriptionAr:
          "ريل 9:16 سريع الإيقاع لإبراز القهوة المختصة والمشروبات الباردة بأعلى معدل حفظ ومشاركة.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=720&q=80",
        mediaUrl: "https://www.instagram.com/makido_agency/",
        mediaResourceType: "embed",
        platform: "instagram",
        viewsLabel: "94K views",
        metricsJson: JSON.stringify([
          { label: "Views", value: "94K" },
          { label: "Footfall", value: "+190%" },
        ]),
        displayOrder: 1,
      },
      {
        graduateId: null,
        industryId: indBySlug.get("food-drinks") ?? null,
        ownerType: "agency",
        clientName: "Smash Lab",
        type: "campaign",
        titleEn: "Smash Lab — Weekend Delivery Ad Funnel",
        titleAr: "سماش لاب — حملة طلبات الويك إند",
        descriptionEn:
          "Geo-targeted Meta Reels + carousel campaign scaling direct WhatsApp & Talabat orders.",
        descriptionAr:
          "حملة ميتا مستهدفة جغرافياً لرفع طلبات التوصيل المباشر بأقل تكلفة للطلب.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
        mediaUrl:
          "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
        mediaResourceType: "image",
        platform: "cloudinary",
        metricsJson: JSON.stringify([
          { label: "ROAS", value: "4.6x" },
          { label: "Orders", value: "+310%" },
        ]),
        displayOrder: 2,
      },
      {
        graduateId: null,
        industryId: indBySlug.get("gym-fitness") ?? null,
        ownerType: "agency",
        clientName: "Iron Peak Gym",
        type: "reel",
        titleEn: "Iron Peak — Cinematic Gym Hype Reel",
        titleAr: "أيرون بيك جيم — ريل تشويقي للاشتراكات",
        descriptionEn:
          "Moody dark-lit gym promo with kinetic sound design driving monthly membership signups.",
        descriptionAr:
          "تصوير سينمائي داخل الجيم بإضاءة درامية وهندسة صوتية لزيادة اشتراكات الأعضاء الجدد.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=720&q=80",
        mediaUrl: "https://www.instagram.com/makido_agency/",
        mediaResourceType: "embed",
        platform: "instagram",
        viewsLabel: "128K views",
        metricsJson: JSON.stringify([
          { label: "Leads", value: "640+" },
          { label: "CPL", value: "28 EGP" },
        ]),
        displayOrder: 1,
      },
      {
        graduateId: null,
        industryId: indBySlug.get("fashion-brands") ?? null,
        ownerType: "agency",
        clientName: "SAVVY Egypt",
        type: "reel",
        titleEn: "Winter Streetwear Drop — Lookbook Reel",
        titleAr: "كوليكشن الشتاء — ريل استعراض الخامة والفيت",
        descriptionEn:
          "Studio + outdoor streetwear lookbook reel paired with direct Meta conversion ads.",
        descriptionAr:
          "تصوير كوليكشن الشتاء بتفاصيل الخامة والمقاسات مع حملة مبيعات مباشرة على إنستجرام.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=720&q=80",
        mediaUrl: "https://www.instagram.com/makido_agency/",
        mediaResourceType: "embed",
        platform: "instagram",
        viewsLabel: "112K views",
        metricsJson: JSON.stringify([
          { label: "ROAS", value: "4.2x" },
          { label: "CTR", value: "3.1%" },
        ]),
        displayOrder: 1,
      },
      {
        graduateId: null,
        industryId: indBySlug.get("fashion-brands") ?? null,
        ownerType: "agency",
        clientName: "Noir Studio",
        type: "design",
        titleEn: "Noir Apparel — Launch Identity & Social Kit",
        titleAr: "نوار ستوديو — الهوية البصرية وحملة السوشيال",
        descriptionEn:
          "Minimalist luxury brand identity, woven labels, packaging, and 18 launch creatives.",
        descriptionAr:
          "تصميم هوية بصرية فخمة وباكدجنج وحملة إطلاق متكاملة على السوشيال ميديا.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80",
        mediaUrl:
          "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80",
        mediaResourceType: "image",
        platform: "cloudinary",
        metricsJson: JSON.stringify([
          { label: "Sell-Through", value: "92%" },
        ]),
        displayOrder: 2,
      },
      {
        graduateId: null,
        industryId: indBySlug.get("medical-clinics") ?? null,
        ownerType: "agency",
        clientName: "Pearl Dental Studio",
        type: "campaign",
        titleEn: "Pearl Dental — Patient Trust & Booking Funnel",
        titleAr: "بيرل دينتال — حملة بناء الثقة وحجز الكشوفات",
        descriptionEn:
          "Educational doctor reels + WhatsApp booking funnel lifting monthly qualified clinic visits.",
        descriptionAr:
          "فيديوهات توعوية للطبيب مع حملة حجوزات واتساب لزيادة الكشوفات المؤكدة شهرياً.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
        mediaUrl:
          "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
        mediaResourceType: "image",
        platform: "facebook",
        metricsJson: JSON.stringify([
          { label: "Bookings", value: "380+" },
          { label: "Show-Up", value: "84%" },
        ]),
        displayOrder: 1,
      },
      {
        graduateId: null,
        industryId: indBySlug.get("factories-b2b") ?? null,
        ownerType: "agency",
        clientName: "Delta Metal Works",
        type: "reel",
        titleEn: "Delta Factory — Industrial Line Documentary",
        titleAr: "مصنع دلتا — فيلم تعريفي لخطوط الإنتاج",
        descriptionEn:
          "High-precision factory floor cinematography showcasing manufacturing scale for B2B buyers.",
        descriptionAr:
          "تصوير احترافي لخطوط الإنتاج وجودة التصنيع لجذب الموزعين والتعاقدات التجارية.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
        mediaUrl:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
        mediaResourceType: "image",
        platform: "cloudinary",
        metricsJson: JSON.stringify([
          { label: "B2B Leads", value: "+185%" },
        ]),
        displayOrder: 1,
      },
      {
        graduateId: null,
        industryId: indBySlug.get("commercial-promo") ?? null,
        ownerType: "agency",
        clientName: "Velvet Fragrance",
        type: "reel",
        titleEn: "Velvet Oud — Commercial Hero Film",
        titleAr: "فيلفيت عود — إعلان تجاري سينمائي",
        descriptionEn:
          "Studio macro lighting and moody commercial edit designed for high-ticket brand positioning.",
        descriptionAr:
          "إعلان تجاري بإضاءة استوديو احترافية ولقطات ماكرو لإبراز فخامة المنتج.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=720&q=80",
        mediaUrl: "https://www.instagram.com/makido_agency/",
        mediaResourceType: "embed",
        platform: "instagram",
        viewsLabel: "215K views",
        metricsJson: JSON.stringify([
          { label: "Views", value: "215K" },
          { label: "Save Rate", value: "8.4%" },
        ]),
        displayOrder: 1,
      },
    ]);
    didSeed = true;
  }

  // 3. Seed Dual Testimonials (Agency Clients + Academy Graduates) if empty
  const existingTesti = await db.select({ total: count() }).from(testimonials);
  if ((existingTesti[0]?.total ?? 0) === 0) {
    const allGrads = await db
      .select({ id: graduates.id, slug: graduates.slug })
      .from(graduates);
    const gradBySlug = new Map(allGrads.map((g) => [g.slug, g.id]));

    await db.insert(testimonials).values([
      // Agency Client Feedback
      {
        audience: "client",
        format: "quote",
        authorNameEn: "Karim El-Sayed",
        authorNameAr: "كريم السيد",
        roleOrBrandEn: "Founder · Smash Lab Burgers",
        roleOrBrandAr: "مؤسس مطعم سماش لاب",
        quoteEn:
          "Within 3 weeks of shooting our new 9:16 reels and launching Meta ads with MAKIDO, our weekend delivery orders tripled and our cost per order dropped in half.",
        quoteAr:
          "خلال 3 أسابيع بس من تصوير الريلز الجديدة وإطلاق إعلانات ميتا مع ماكيدو، طلبات الويك إند اتضاعفت 3 مرات وتكلفة الطلب قلت للنص.",
        metricBadge: "+310% Orders",
        rating: 5,
        industryId: indBySlug.get("food-drinks") ?? null,
        trackKey: "",
        graduateId: null,
        isFeatured: true,
        displayOrder: 1,
      },
      {
        audience: "client",
        format: "quote",
        authorNameEn: "Capt. Tarek Mansour",
        authorNameAr: "كابتن طارق منصور",
        roleOrBrandEn: "Owner · Iron Peak Fitness",
        roleOrBrandAr: "مالك أيرون بيك جيم",
        quoteEn:
          "MAKIDO understood gym culture immediately. Their reels looked like a movie trailer and brought over 600 qualified membership inquiries in our first campaign.",
        quoteAr:
          "فريق ماكيدو فاهم شغل الجيمات صح؛ الريلز طلعت بمستوى سينمائي وجابت أكتر من 600 استفسار اشتراك حقيقي في أول حملة.",
        metricBadge: "640+ Leads",
        rating: 5,
        industryId: indBySlug.get("gym-fitness") ?? null,
        trackKey: "",
        graduateId: null,
        isFeatured: true,
        displayOrder: 2,
      },
      {
        audience: "client",
        format: "quote",
        authorNameEn: "Dr. Maha Abdelrahman",
        authorNameAr: "د. مها عبد الرحمن",
        roleOrBrandEn: "Director · Pearl Dental Studio",
        roleOrBrandAr: "مديرة مركز بيرل لطب الأسنان",
        quoteEn:
          "Clean medical positioning without cheesy ads. Patients walk in already trusting our clinic because of the educational reels and visual identity MAKIDO built.",
        quoteAr:
          "شغل طبي راقي ومحترم بدون ابتذال. المرضى بيدخلوا العيادة واثقين فينا من قبل الكشف بسبب جودة الفيديوهات والهوية اللي عملتها ماكيدو.",
        metricBadge: "380+ Bookings",
        rating: 5,
        industryId: indBySlug.get("medical-clinics") ?? null,
        trackKey: "",
        graduateId: null,
        isFeatured: true,
        displayOrder: 3,
      },
      {
        audience: "client",
        format: "quote",
        authorNameEn: "Mostafa Adel",
        authorNameAr: "مصطفى عادل",
        roleOrBrandEn: "Co-Founder · Noir Apparel",
        roleOrBrandAr: "شريك مؤسس · براند نوار للملابس",
        quoteEn:
          "From studio lookbook reels to Meta scaling, MAKIDO acted like an internal growth partner — we hit 4.2x ROAS on our winter drop.",
        quoteAr:
          "من تصوير اللوك بوك لإدارة الإعلانات الممولة، ماكيدو اشتغلوا معانا كشركاء نجاح وحققنا عائد 4.2x في إطلاق كوليكشن الشتاء.",
        metricBadge: "4.2x ROAS",
        rating: 5,
        industryId: indBySlug.get("fashion-brands") ?? null,
        trackKey: "",
        graduateId: null,
        isFeatured: true,
        displayOrder: 4,
      },
      // Academy Graduate Course Feedback
      {
        audience: "graduate",
        format: "quote",
        authorNameEn: "Youssef Tarek",
        authorNameAr: "يوسف طارق",
        roleOrBrandEn: "Cohort 04 · Marketing & Reel Making",
        roleOrBrandAr: "الدفعة 04 · التسويق وصناعة الريلز",
        quoteEn:
          "Zero dry theory — we worked on real Egyptian brands from week two. I graduated with a live portfolio on MAKIDO and landed my first 2 retainer clients within 10 days.",
        quoteAr:
          "مفيش كلام نظري ممل — اشتغلنا على براندات حقيقية من تاني أسبوع. اتخرجت ببورتفوليو جاهز على موقع ماكيدو وقفلت أول عميلين خلال 10 أيام.",
        metricBadge: "2 Clients in 10 Days",
        rating: 5,
        industryId: null,
        trackKey: "marketing",
        graduateId: gradBySlug.get("youssef-tarek") ?? null,
        isFeatured: true,
        displayOrder: 1,
      },
      {
        audience: "graduate",
        format: "quote",
        authorNameEn: "Salma Hassan",
        authorNameAr: "سلمى حسن",
        roleOrBrandEn: "Cohort 04 · Graphic Design Track",
        roleOrBrandAr: "الدفعة 04 · مسار تصميم الجرافيك",
        quoteEn:
          "The agency critique sessions completely upgraded my art direction and typography. Clients now take my pricing seriously when I send them my MAKIDO certified portfolio link.",
        quoteAr:
          "جلسات المراجعة والتوجيه العملي غيرت مستوايا في الإخراج الفني والتايبوجرافي تماماً. لينك البورتفوليو المعتمد من ماكيدو فرق معايا جداً في إقناع العملاء.",
        metricBadge: "Agency-Ready Portfolio",
        rating: 5,
        industryId: null,
        trackKey: "graphic_design",
        graduateId: gradBySlug.get("salma-hassan") ?? null,
        isFeatured: true,
        displayOrder: 2,
      },
      {
        audience: "graduate",
        format: "quote",
        authorNameEn: "Nour El-Din",
        authorNameAr: "نور الدين",
        roleOrBrandEn: "Cohort 04 · Reel Making Track",
        roleOrBrandAr: "الدفعة 04 · مسار صناعة الريلز",
        quoteEn:
          "Learning studio lighting, viral hook pacing, and commercial editing hands-on gave me the exact workflow agencies pay for.",
        quoteAr:
          "تطبيق الإضاءة التجارية وكتابة الهوكس والمونتاج السريع عملياً في الاستوديو إداني نفس طريقة شغل الوكالات اللي السوق محتاجها.",
        metricBadge: "110K+ Reel Views",
        rating: 5,
        industryId: null,
        trackKey: "reel_making",
        graduateId: gradBySlug.get("nour-eldin") ?? null,
        isFeatured: true,
        displayOrder: 3,
      },
    ]);
    didSeed = true;
  }

  return didSeed;
}

export async function seedDatabaseIfEmpty(
  db: LibSQLDatabase<typeof schema>
): Promise<boolean> {
  const existing = await db.select({ total: count() }).from(graduates);
  let seededGrads = false;

  if ((existing[0]?.total ?? 0) === 0) {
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
            "Full-funnel content strategist helping local Egyptian brands turn Instagram & Facebook followers into loyal repeat buyers.",
          bioAr:
            "استراتيجي محتوى وتسويق رقمي بيساعد البراندات المحلية على تحويل المتابعين على إنستجرام وفيسبوك إلى عملاء دائمين.",
          avatarUrl:
            "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=640&q=80",
          tracks: JSON.stringify(["marketing"]),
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
      .returning({ id: graduates.id, slug: graduates.slug });

    const bySlug = new Map(insertedGrads.map((g) => [g.slug, g.id]));

    await db.insert(portfolioItems).values([
      {
        graduateId: bySlug.get("youssef-tarek")!,
        ownerType: "graduate",
        type: "campaign",
        titleEn: "AURA Skincare — Q4 Launch Campaign",
        titleAr: "حملة إطلاق براند AURA للعناية بالبشرة",
        descriptionEn:
          "Full Meta conversion funnel + UGC hooks scaling daily orders across Cairo & Alexandria.",
        descriptionAr:
          "بناء مسار مبيعات كامل على ميتا مع إعلانات UGC حققت مضاعفة الطلبات اليومية في القاهرة والإسكندرية.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=80",
        mediaUrl:
          "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1200&q=80",
        mediaResourceType: "image",
        platform: "instagram",
        metricsJson: JSON.stringify([
          { label: "ROAS", value: "+3.8x" },
          { label: "Reach", value: "120K" },
        ]),
        displayOrder: 1,
      },
      {
        graduateId: bySlug.get("youssef-tarek")!,
        ownerType: "graduate",
        type: "reel",
        titleEn: "Artisan Coffee — 9:16 Commercial Reel",
        titleAr: "ريل تجاري لكافيه قهوة مختصة 9:16",
        descriptionEn:
          "Fast-paced vertical hook & sound-design edit shot in-studio for Instagram Reels.",
        descriptionAr:
          "تصوير ومونتاج ريل سريع بإيقاع بصري وهندسة صوتية مصمم لإنستجرام ريلز.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80",
        mediaUrl: "https://www.instagram.com/makido_agency/",
        mediaResourceType: "embed",
        platform: "instagram",
        viewsLabel: "82K views",
        metricsJson: JSON.stringify([
          { label: "Views", value: "82K" },
          { label: "Saves", value: "3.4K" },
        ]),
        displayOrder: 2,
      },
      {
        graduateId: bySlug.get("salma-hassan")!,
        ownerType: "graduate",
        type: "design",
        titleEn: "Kairo Roasters — Complete Visual Identity",
        titleAr: "الهوية البصرية الكاملة لـ Kairo Roasters",
        descriptionEn:
          "Logo system, cup packaging, color guidelines, and launch posters for a Cairo specialty roastery.",
        descriptionAr:
          "تصميم الشعار، باكدجنج الأكواب، دليل الألوان، وبوسترات الإطلاق لمحمصة قهوة مختصة.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=900&q=80",
        mediaUrl:
          "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=80",
        mediaResourceType: "image",
        platform: "cloudinary",
        metricsJson: JSON.stringify([{ label: "Deliverables", value: "24 Assets" }]),
        displayOrder: 1,
      },
      {
        graduateId: bySlug.get("omar-khaled")!,
        ownerType: "graduate",
        type: "campaign",
        titleEn: "Streetwear E-Commerce Scaling Case Study",
        titleAr: "دراسة حالة مضاعفة مبيعات براند ملابس",
        descriptionEn:
          "Restructured Meta Advantage+ campaigns, lowered CPA by 38%, and doubled monthly COD revenue.",
        descriptionAr:
          "إعادة هيكلة حملات ميتا وخفض تكلفة الطلب بنسبة 38% ومضاعفة المبيعات الشهرية.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
        mediaUrl:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        mediaResourceType: "image",
        platform: "facebook",
        metricsJson: JSON.stringify([
          { label: "ROAS", value: "4.4x" },
          { label: "CPA Drop", value: "-38%" },
        ]),
        displayOrder: 1,
      },
      {
        graduateId: bySlug.get("nour-eldin")!,
        ownerType: "graduate",
        type: "reel",
        titleEn: "Luxury Perfume — Studio Lighting Reel",
        titleAr: "ريل إضاءة استوديو لبراند عطور فاخر",
        descriptionEn:
          "Moody backlit product cinematography shot in 4K 9:16 for Instagram & Facebook Reels.",
        descriptionAr:
          "تصوير منتجات بإضاءة سينمائية خلفية بدقة 4K لإنستجرام وفيسبوك ريلز.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80",
        mediaUrl: "https://www.instagram.com/makido_agency/",
        mediaResourceType: "embed",
        platform: "instagram",
        viewsLabel: "110K views",
        metricsJson: JSON.stringify([
          { label: "Views", value: "110K" },
          { label: "Watch Time", value: "94%" },
        ]),
        displayOrder: 1,
      },
      {
        graduateId: bySlug.get("mariam-adel")!,
        ownerType: "graduate",
        type: "design",
        titleEn: "Bilingual Editorial Poster Series",
        titleAr: "سلسلة بوسترات تايبوجرافي عربي وإنجليزي",
        descriptionEn:
          "Expressive modern Arabic calligraphy paired with bold Swiss grid typography.",
        descriptionAr:
          "دمج الخط العربي الحديث مع التصميم الشبكي الجريء لحملات فنية وتجارية.",
        thumbnailUrl:
          "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80",
        mediaUrl:
          "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
        mediaResourceType: "image",
        platform: "cloudinary",
        metricsJson: JSON.stringify([{ label: "Series", value: "12 Posters" }]),
        displayOrder: 1,
      },
      {
        graduateId: bySlug.get("karim-nabil")!,
        ownerType: "graduate",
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
        businessIndustry: "",
        notes: "Interested in the next studio cohort starting next month.",
        status: "new",
      },
      {
        kind: "agency_service",
        fullName: "Laila Mansour",
        phone: "+20 112 987 6543",
        email: "laila@boutique-eg.com",
        trackOrService: "Commercial Reels Production + Performance Advertising",
        businessIndustry: "Fashion & Brands",
        notes: "Looking for monthly reels production + Meta ads for our fashion brand.",
        status: "contacted",
      },
    ]);

    seededGrads = true;
  }

  const seededV2 = await seedV2DefaultsIfEmpty(db);
  return seededGrads || seededV2;
}
