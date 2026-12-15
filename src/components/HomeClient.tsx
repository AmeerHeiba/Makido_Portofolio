"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  GraduationCap,
  Loader2,
  MessageCircle,
  Pause,
  Play,
  Quote,
  Send,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import {
  AGENCY_SERVICES,
  PROCESS_STEPS,
  buildWhatsAppLink,
} from "@/lib/brand";
import type { IndustryDTO, TestimonialDTO } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { trackEvent } from "@/lib/tracking";
import { RevealOnScroll } from "./RevealOnScroll";

interface GraduateAvatarMini {
  name: string;
  url: string;
}

interface HomeClientProps {
  industries: IndustryDTO[];
  clientTestimonials: TestimonialDTO[];
  totalWorks: number;
  graduatesCount: number;
  graduateAvatars?: GraduateAvatarMini[];
  showreelVideoUrl?: string;
}

const SERVICES_CYCLE_MS = 4200;
const PROCESS_CYCLE_MS = 3600;
const SHOWREEL_SLIDE_MS = 3800;

const MARQUEE_ITEMS = [
  "KAIRO BREW",
  "9:16 COMMERCIAL REELS",
  "SMASH LAB",
  "META PERFORMANCE ADS",
  "IRON PEAK GYM",
  "VISUAL IDENTITY",
  "PEARL DENTAL",
  "MAKIDO ACADEMY",
  "NOIR APPAREL",
  "STUDIO LIGHTING",
];

function OdometerValue({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="inline-flex items-baseline" dir="ltr" aria-label={value}>
      {chars.map((ch, idx) => {
        if (/\d/.test(ch)) {
          const digit = Number(ch);
          return (
            <span key={`${idx}-${chars.length}`} className="odo-window">
              <span
                className="odo-strip"
                style={{ transform: `translateY(-${digit * 1.15}em)` }}
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        }
        return <span key={`${idx}-${ch}`}>{ch}</span>;
      })}
    </span>
  );
}

function getSmartRecommendation(
  industryNameEn: string,
  services: string[],
  lang: "en" | "ar"
): string {
  const hasReels = services.includes("Commercial Reels Production");
  const hasAds = services.includes("Performance Advertising");
  const hasBranding = services.includes("Branding & Visual Identity");
  const lower = industryNameEn.toLowerCase();

  if (lower.includes("food")) {
    return lang === "ar"
      ? "الأنسب للمطاعم والكافيهات: 8 ريلز 9:16 شهرياً للأطباق والمشروبات + حملات ميتا مستهدفة جغرافياً لرفع الطلبات والزيارات."
      : "Recommended for Food & Drinks: 8 mouth-watering 9:16 reels/mo + geo-targeted Meta ads built for daily orders & footfall.";
  }
  if (lower.includes("gym") || lower.includes("fitness")) {
    return lang === "ar"
      ? "الأنسب للجيم واللياقة: ريلز حماسية داخل الجيم + حملات Leads مباشرة على واتساب لمضاعفة الاشتراكات الشهرية."
      : "Recommended for Gym & Fitness: high-energy facility hype reels + WhatsApp lead funnels to grow monthly memberships.";
  }
  if (lower.includes("fashion") || lower.includes("brand")) {
    return lang === "ar"
      ? "الأنسب لبراندات الملابس: تصوير Lookbook & Reels يبرز الخامة والفيت + حملات مبيعات Conversion مركّزة على الـ ROAS."
      : "Recommended for Fashion & Brands: studio lookbook reels showcasing fit & fabric + ROAS-focused Meta conversion campaigns.";
  }
  if (lower.includes("medical") || lower.includes("clinic")) {
    return lang === "ar"
      ? "الأنسب للعيادات والطب: فيديوهات توعوية راقية للطبيب تبني الثقة + حملات حجز كشوفات مؤكدة بدون إعلانات عشوائية."
      : "Recommended for Medical & Clinics: clean trust-building doctor reels + qualified appointment booking campaigns.";
  }
  if (lower.includes("factor") || lower.includes("b2b")) {
    return lang === "ar"
      ? "الأنسب للمصانع والشركات: فيلم تعريفي احترافي لخطوط الإنتاج + هوية رقمية وحملات B2B لجذب الموزعين والتعاقدات."
      : "Recommended for Factories & B2B: industrial production film + corporate brand positioning for trade & wholesale leads.";
  }
  if (hasReels && hasAds) {
    return lang === "ar"
      ? "خطة النمو الأسرع: إنتاج ريلز تجارية أسبوعية + اختبار زوايا إعلانية على ميتا لتحويل المشاهدات لمبيعات فعلية."
      : "Fastest growth stack: weekly commercial 9:16 reels paired with Meta creative A/B testing to turn views into revenue.";
  }
  if (hasBranding) {
    return lang === "ar"
      ? "بداية قوية لبراندك: بناء هوية بصرية كاملة ودليل استخدام يميّزك قبل إطلاق أول حملة ممولة."
      : "Strong foundation: full visual identity & art direction system so your brand stands out from day one.";
  }
  return lang === "ar"
    ? "خطة مخصصة بالكامل حسب مجالك وأهدافك — هنراجع صفحتك ونبعتلك عرض سعر واضح خلال 24 ساعة."
    : "Tailored agency roadmap built around your business goals — we audit your channels and send a clear proposal within 24h.";
}

function ServiceMicroVisual({
  serviceKey,
  accent,
  graduateAvatars,
  lang,
}: {
  serviceKey: string;
  accent: string;
  graduateAvatars: GraduateAvatarMini[];
  lang: "en" | "ar";
}) {
  if (serviceKey === "social_media") {
    return (
      <div className="mb-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/35 p-2.5">
        {[
          { label: "IG", stat: "+18%" },
          { label: "FB", stat: "+24%" },
          { label: "CAL", stat: "30d" },
        ].map((tile) => (
          <div
            key={tile.label}
            className="flex flex-col items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] py-2.5 text-center"
          >
            <span className="text-[10px] font-semibold tracking-wider text-[#9AA3A8]">
              {tile.label}
            </span>
            <span className="font-display mt-0.5 text-xs font-bold text-[#F6F3EE]" dir="ltr">
              {tile.stat}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (serviceKey === "reels") {
    return (
      <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/35 p-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-9 w-7 items-center justify-center rounded-md border text-[#F6F3EE]"
            style={{ borderColor: `${accent}88`, backgroundColor: `${accent}24` }}
          >
            <Play className="h-3 w-3 fill-current" />
          </span>
          <div>
            <div className="text-xs font-semibold text-[#F6F3EE]" dir="ltr">
              9:16 · 4K 60fps
            </div>
            <div className="text-[11px] text-[#9AA3A8]">
              {lang === "ar" ? "مونتاج وإضاءة تجارية" : "Commercial Hook & Edit"}
            </div>
          </div>
        </div>
        <div className="flex items-end gap-1" aria-hidden>
          {[40, 85, 55, 100, 65].map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full"
              style={{ height: `${Math.round(h * 0.2)}px`, backgroundColor: accent }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (serviceKey === "branding") {
    return (
      <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/35 p-3">
        <div className="flex items-center gap-1.5">
          {["#5A1823", "#0A0506", "#9AA3A8", "#F6F3EE"].map((hex) => (
            <span
              key={hex}
              className="h-6 w-6 rounded-full border border-white/25"
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
        <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#D8D1D3] uppercase" dir="ltr">
          Aa · Grid · Brand Book
        </span>
      </div>
    );
  }

  if (serviceKey === "advertising") {
    return (
      <div className="mb-4 flex items-end justify-between gap-3 rounded-xl border border-white/10 bg-black/35 px-3.5 py-3">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-[#9AA3A8]">
            {lang === "ar" ? "نمو العائد الأسبوعي" : "Weekly ROAS Lift"}
          </div>
          <div className="font-display mt-0.5 text-sm font-bold text-[#F6F3EE]" dir="ltr">
            1.8x → 4.2x
          </div>
        </div>
        <div className="flex items-end gap-1.5" aria-hidden>
          {[28, 42, 58, 76, 100].map((pct, i) => (
            <span
              key={i}
              className="w-2.5 rounded-t-sm transition-all"
              style={{
                height: `${Math.round(pct * 0.34)}px`,
                backgroundColor: i === 4 ? accent : `${accent}66`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Service 05: MAKIDO Academy — Real Graduate Avatars Stack
  return (
    <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/35 p-3">
      <div className="flex -space-x-2 rtl:space-x-reverse">
        {graduateAvatars.slice(0, 4).map((g) => (
          <img
            key={g.name}
            src={g.url}
            alt={g.name}
            className="h-8 w-8 rounded-full border-2 border-[#0E0608] object-cover object-top"
            loading="lazy"
          />
        ))}
      </div>
      <span className="text-[11px] font-semibold text-[#F6F3EE]">
        {lang === "ar" ? "خريجون معتمدون" : "Certified Graduates"}
      </span>
    </div>
  );
}

export function HomeClient({
  industries,
  clientTestimonials,
  totalWorks,
  graduatesCount,
  graduateAvatars = [],
  showreelVideoUrl = "",
}: HomeClientProps) {
  const { lang, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

  // Hero animated mount state + Showreel Preview state
  const [heroMounted, setHeroMounted] = useState(false);
  const [reelSlideIdx, setReelSlideIdx] = useState(0);
  const [showreelOpen, setShowreelOpen] = useState(false);

  // Services kinetic state + auto-scroll & pause-on-hover + wheel support
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [servicesPaused, setServicesPaused] = useState(false);
  const [servicesManualPause, setServicesManualPause] = useState(false);
  const servicesStageRef = useRef<HTMLDivElement | null>(null);
  const activeServiceIdxRef = useRef(0);
  const lastServiceWheelRef = useRef(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Industries odometer highlight state
  const [activeIndIdx, setActiveIndIdx] = useState(0);

  // Process 1-2-3-4 kinetic state + auto-scroll & pause-on-hover
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [processPaused, setProcessPaused] = useState(false);
  const processStageRef = useRef<HTMLDivElement | null>(null);
  const activeStepIdxRef = useRef(0);
  const lastProcessWheelRef = useRef(0);

  // Spotlight Scope Builder state
  const [selectedIndustry, setSelectedIndustry] = useState<string>(
    industries[0]?.nameEn || "Food & Drinks"
  );
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Commercial Reels Production",
    "Performance Advertising",
  ]);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadNotes, setLeadNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const showreelSlides = useMemo(() => {
    const picks = industries.slice(0, 4);
    if (picks.length > 0) return picks;
    return [];
  }, [industries]);

  // Trigger Hero Odometer roll right after mount
  useEffect(() => {
    const id = window.setTimeout(() => setHeroMounted(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  // Cycle temporary cinematic visual showreel frames when no MP4 showreel is set
  useEffect(() => {
    if (showreelVideoUrl || showreelSlides.length <= 1) return;
    const id = window.setInterval(() => {
      setReelSlideIdx((prev) => (prev + 1) % showreelSlides.length);
    }, SHOWREEL_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [showreelVideoUrl, showreelSlides.length]);

  // Auto-cycle Services (01 -> 05) — pauses smoothly on hover/focus or manual pause
  const isServicesAutoActive = !servicesPaused && !servicesManualPause;
  useEffect(() => {
    if (!isServicesAutoActive) return;
    const timer = window.setInterval(() => {
      setActiveServiceIdx((prev) => (prev + 1) % AGENCY_SERVICES.length);
    }, SERVICES_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isServicesAutoActive, activeServiceIdx]);

  // Auto-cycle Process Steps (01 -> 04) — pauses smoothly on hover/focus
  useEffect(() => {
    if (processPaused) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, PROCESS_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [processPaused, activeStepIdx]);

  // Keep refs synced for non-passive native wheel listeners
  useEffect(() => {
    activeServiceIdxRef.current = activeServiceIdx;
  }, [activeServiceIdx]);

  useEffect(() => {
    activeStepIdxRef.current = activeStepIdx;
  }, [activeStepIdx]);

  // Native non-passive wheel stepping on Services stage
  useEffect(() => {
    const el = servicesStageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 16) return;
      const goingNext = e.deltaY > 0;
      const current = activeServiceIdxRef.current;
      if (goingNext && current === AGENCY_SERVICES.length - 1) return;
      if (!goingNext && current === 0) return;

      e.preventDefault();
      const now = Date.now();
      if (now - lastServiceWheelRef.current < 360) return;
      lastServiceWheelRef.current = now;

      setActiveServiceIdx((prev) =>
        goingNext
          ? Math.min(AGENCY_SERVICES.length - 1, prev + 1)
          : Math.max(0, prev - 1)
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // Native non-passive wheel stepping on Process stage
  useEffect(() => {
    const el = processStageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 16) return;
      const goingNext = e.deltaY > 0;
      const current = activeStepIdxRef.current;
      if (goingNext && current === PROCESS_STEPS.length - 1) return;
      if (!goingNext && current === 0) return;

      e.preventDefault();
      const now = Date.now();
      if (now - lastProcessWheelRef.current < 340) return;
      lastProcessWheelRef.current = now;

      setActiveStepIdx((prev) =>
        goingNext
          ? Math.min(PROCESS_STEPS.length - 1, prev + 1)
          : Math.max(0, prev - 1)
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const activeService = AGENCY_SERVICES[activeServiceIdx] ?? AGENCY_SERVICES[0];
  const highlightedInd = industries[activeIndIdx] ?? industries[0];
  const activeStep = PROCESS_STEPS[activeStepIdx] ?? PROCESS_STEPS[0];
  const activeShowreelSlide = showreelSlides[reelSlideIdx] ?? showreelSlides[0];

  const featuredReviews = useMemo(() => {
    const featured = clientTestimonials.filter((r) => r.isFeatured);
    return (featured.length > 0 ? featured : clientTestimonials).slice(0, 3);
  }, [clientTestimonials]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const toggleScopeService = (titleEn: string) => {
    setSelectedServices((prev) =>
      prev.includes(titleEn)
        ? prev.length > 1
          ? prev.filter((item) => item !== titleEn)
          : prev
        : [...prev, titleEn]
    );
  };

  const selectedIndustryLabel = useMemo(() => {
    const match = industries.find((i) => i.nameEn === selectedIndustry);
    if (!match) return selectedIndustry;
    return lang === "ar" ? match.nameAr : match.nameEn;
  }, [industries, selectedIndustry, lang]);

  const smartRecommendation = useMemo(
    () => getSmartRecommendation(selectedIndustry, selectedServices, lang),
    [selectedIndustry, selectedServices, lang]
  );

  const scopeSummaryText = selectedServices.join(" + ");

  const whatsappBrief = `مرحباً ماكيدو، عايز أبدأ مشروع جديد.\nنوع البيزنس: ${selectedIndustryLabel}\nالخدمات المطلوبة: ${scopeSummaryText}${
    leadName ? `\nالاسم: ${leadName}` : ""
  }${leadPhone ? `\nالموبايل: ${leadPhone}` : ""}${
    leadNotes ? `\nتفاصيل: ${leadNotes}` : ""
  }`;

  const handleScopeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "agency_service",
          fullName: leadName,
          phone: leadPhone,
          businessIndustry: selectedIndustry,
          trackOrService: scopeSummaryText,
          notes: leadNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send request");
      trackEvent("Lead", {
        industry: selectedIndustry,
        services: scopeSummaryText,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : t("Could not submit request. Please try again.", "تعذر إرسال الطلب، حاول مرة أخرى.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative">
      {/* ==================== 1. COMPACT AGENCY-FIRST KINETIC HERO + SHOWREEL CARD ==================== */}
      <section className="relative flex min-h-[calc(86vh-68px)] flex-col justify-center overflow-hidden">
        <div
          aria-hidden
          className="makido-aurora-orb pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(90,24,35,0.42)_0%,rgba(90,24,35,0.14)_46%,transparent_72%)] blur-2xl"
        />

        <div className="makido-container relative py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#D8D1D3] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9AA3A8] animate-pulse" />
                <span>
                  {t(
                    "MAKIDO · MARKETING & ADVERTISING AGENCY",
                    "ماكيدو · وكالة التسويق والإعلان"
                  )}
                </span>
              </div>

              <h1
                className={`hero-reveal-delay-1 font-display mt-6 text-4xl font-bold tracking-tight text-[#F6F3EE] sm:text-5xl lg:text-6xl ${
                  isRtl ? "leading-[1.22]" : "leading-[1.08]"
                }`}
              >
                {lang === "ar" ? (
                  <>
                    علامتك التجارية تستحق أن{" "}
                    <span className="bg-gradient-to-l from-[#F6F3EE] via-[#F6F3EE] to-[#9AA3A8] bg-clip-text text-transparent">
                      تُرى وتبيع.
                    </span>
                  </>
                ) : (
                  <>
                    YOUR BRAND DESERVES{" "}
                    <span className="bg-gradient-to-r from-[#F6F3EE] via-[#F6F3EE] to-[#9AA3A8] bg-clip-text text-transparent">
                      TO BE SEEN.
                    </span>
                  </>
                )}
              </h1>

              <p className="hero-reveal-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#A8B0B5] sm:text-lg">
                {t(
                  "Commercial 9:16 reels, visual branding, and ROI-driven Meta campaigns built for Egyptian businesses — plus our hands-on creative academy.",
                  "نصنع ريلز تجارية 9:16، هويات بصرية فخمة، وحملات إعلانية ممولة مبنية على الأرقام للبراندات المصرية — بجانب أكاديمية ماكيدو للتدريب العملي."
                )}
              </p>

              <div className="hero-reveal-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#industries"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#9E2A3D] bg-[#5A1823] px-7 py-3.5 text-sm font-semibold text-[#F6F3EE] shadow-[0_0_30px_-6px_rgba(158,42,61,0.9)] transition hover:-translate-y-0.5 hover:bg-[#701E2C]"
                >
                  <span>{t("Explore Work by Industry", "تصفح أعمالنا حسب مجالك")}</span>
                  <ArrowIcon className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="makido-pill inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold hover:-translate-y-0.5"
                >
                  <span>{t("Start a Project", "اطلب عرض سعر")}</span>
                </a>
              </div>

              {/* Clean Mobile-First Scroll Cue to Services */}
              <div className="hero-reveal-delay-3 mt-9 flex items-center gap-4">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#9AA3A8] uppercase transition hover:text-[#F6F3EE]"
                >
                  <span className="makido-scroll-bob inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 transition group-hover:border-[#9AA3A8]">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                  <span>{t("Scroll to Services", "انزل لاستكشاف خدماتنا")}</span>
                </a>
              </div>
            </div>

            {/* Clean Floating 3D Glass Card WITH Showreel Visual Preview (Ready to Swap with Real MP4) */}
            <div className="hero-reveal-delay-2 lg:col-span-5">
              <div
                onMouseMove={handleStageMouseMove}
                onMouseLeave={resetTilt}
                className="relative mx-auto max-w-md lg:max-w-none"
                style={{ perspective: "900px" }}
              >
                <div
                  aria-hidden
                  className="makido-god-rays pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] rounded-full"
                  style={{ "--ray-color": "rgba(90, 24, 35, 0.45)" } as React.CSSProperties}
                />

                <div className="makido-float-slow">
                  <div
                    className="makido-glass-3d makido-sheen relative overflow-hidden rounded-3xl p-4 sm:p-5"
                    style={{
                      transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    }}
                  >
                    {/* Top Visual Showreel Window (MP4 if configured, else Ken Burns Visual Preview) */}
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent("ShowreelPlay", { source: "hero_card" });
                        setShowreelOpen(true);
                      }}
                      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#120609] text-left cursor-pointer"
                    >
                      {showreelVideoUrl ? (
                        <video
                          src={showreelVideoUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        activeShowreelSlide && (
                          <img
                            key={activeShowreelSlide.slug}
                            src={activeShowreelSlide.coverImageUrl}
                            alt={activeShowreelSlide.nameEn}
                            className="makido-ken-burns h-full w-full object-cover"
                          />
                        )
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0506]/92 via-[#0A0506]/25 to-[#0A0506]/45" />

                      {/* Top Badges */}
                      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0506]/75 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#F6F3EE] uppercase backdrop-blur-md">
                          <Film className="h-3 w-3 text-[#9AA3A8]" />
                          {t("2026 Showreel", "شوريـل 2026")}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5A1823]/95 px-2.5 py-1 text-[10px] font-semibold text-[#F6F3EE]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F6F3EE] animate-pulse" />
                          {t("Egypt", "مصر")}
                        </span>
                      </div>

                      {/* Centered Play Trigger */}
                      <span className="absolute left-1/2 top-1/2 inline-flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6F3EE]/55 bg-[#0A0506]/70 text-[#F6F3EE] shadow-[0_0_30px_rgba(90,24,35,0.85)] backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#F6F3EE] group-hover:bg-[#5A1823]">
                        <Play className="h-5 w-5 fill-current" />
                      </span>

                      {/* Bottom Caption + Live Slide Bars */}
                      <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-[#F6F3EE]">
                            {activeShowreelSlide
                              ? lang === "ar"
                                ? activeShowreelSlide.nameAr
                                : activeShowreelSlide.nameEn
                              : "MAKIDO Production"}
                          </div>
                          <div className="text-[10px] text-[#C2C8CC]">
                            {t("Click to preview reel highlights", "اضغط لمعاينة أبرز أعمالنا")}
                          </div>
                        </div>

                        {!showreelVideoUrl && showreelSlides.length > 1 && (
                          <div className="flex items-center gap-1" dir="ltr">
                            {showreelSlides.map((s, idx) => (
                              <span
                                key={s.slug}
                                className={`h-1 rounded-full transition-all ${
                                  idx === reelSlideIdx ? "w-5 bg-[#F6F3EE]" : "w-1.5 bg-white/30"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </button>

                    {/* Clean 3-Metric Odometer Row */}
                    <div className="mt-4 grid grid-cols-3 gap-2 border-b border-white/10 pb-4 text-center">
                      <div>
                        <div className="font-display text-xl font-bold text-[#F6F3EE] sm:text-2xl" dir="ltr">
                          <OdometerValue value={heroMounted ? String(industries.length) : "0"} />
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9AA3A8]">
                          {t("Sectors", "مجالات")}
                        </div>
                      </div>
                      <div className="border-x border-white/10">
                        <div className="font-display text-xl font-bold text-[#F6F3EE] sm:text-2xl" dir="ltr">
                          <OdometerValue value={heroMounted ? `${totalWorks}+` : "00+"} />
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9AA3A8]">
                          {t("Works", "أعمال")}
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-xl font-bold text-[#F6F3EE] sm:text-2xl" dir="ltr">
                          <OdometerValue value={heroMounted ? `${graduatesCount}+` : "0+"} />
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9AA3A8]">
                          {t("Talents", "خريجين")}
                        </div>
                      </div>
                    </div>

                    {/* Single Compact Quick Action Link */}
                    <Link
                      href="/academy"
                      className="group mt-3.5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-[#D8D1D3] transition hover:border-[#8A2536] hover:bg-[#5A1823]/30"
                    >
                      <span className="inline-flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-[#9AA3A8]" />
                        {t("MAKIDO Academy & Certified Graduates", "أكاديمية ماكيدو وبورتفوليو الخريجين")}
                      </span>
                      <ChevronIcon className="h-4 w-4 text-[#9AA3A8] transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== INFINITE BRAND & CAPABILITIES MARQUEE ==================== */}
      <div
        className="makido-marquee-wrap overflow-hidden border-y border-white/10 bg-[#0A0506]/90 py-3"
        dir="ltr"
        aria-label="MAKIDO brands and capabilities"
      >
        <div className="makido-marquee-track items-center gap-8 text-[11px] font-semibold tracking-[0.22em] text-[#9AA3A8] uppercase">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 bg-[#5A1823]" />
            </span>
          ))}
        </div>
      </div>

      {/* ==================== 2. KINETIC 3D SERVICES SHOWCASE (AUTO-CYCLE + MICRO-VISUALS) ==================== */}
      <section
        id="services"
        className="relative overflow-x-clip py-20 lg:py-28"
      >
        <RevealOnScroll>
          <div
            className="makido-container"
            onMouseEnter={() => setServicesPaused(true)}
            onMouseLeave={() => {
              setServicesPaused(false);
              resetTilt();
            }}
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                  <span className="makido-square-bullet" />
                  {t("OUR SERVICES · 01 — 05", "خدماتنا · 01 — 05")}
                </p>
                <h2 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE] sm:text-4xl">
                  {t(
                    "Agency Execution & Creative Training Under One Roof",
                    "حلول وكالة متكاملة + أكاديمية تدريب عملية في مكان واحد"
                  )}
                </h2>
              </div>

              {/* Clickable 01-05 Selector + Pause/Resume */}
              <div className="flex flex-wrap items-center gap-2">
                {AGENCY_SERVICES.map((sv, idx) => {
                  const isActive = idx === activeServiceIdx;
                  return (
                    <button
                      key={sv.key}
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                        isActive ? "makido-pill-active" : "makido-pill"
                      }`}
                    >
                      <span className="font-display opacity-75" dir="ltr">
                        {sv.number}
                      </span>
                      <span>{lang === "ar" ? sv.pillAr : sv.pillEn}</span>
                      {isActive && isServicesAutoActive && (
                        <span
                          key={`pill-prog-${activeService.key}`}
                          className="makido-progress-fill pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#F6F3EE]/80"
                          style={{ "--cycle-ms": `${SERVICES_CYCLE_MS}ms` } as React.CSSProperties}
                        />
                      )}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setServicesManualPause((p) => !p)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#C2C8CC] transition hover:border-white/40 hover:text-[#F6F3EE] cursor-pointer"
                  title={
                    servicesManualPause
                      ? t("Resume auto-play", "تشغيل التبديل التلقائي")
                      : t("Pause auto-play", "إيقاف التبديل التلقائي")
                  }
                  aria-label={servicesManualPause ? "Resume auto-play" : "Pause auto-play"}
                >
                  {servicesManualPause ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                </button>
              </div>
            </div>

            {/* Kinetic Stage */}
            <div
              ref={servicesStageRef}
              onMouseMove={handleStageMouseMove}
              className="relative mt-10 overflow-hidden rounded-3xl border border-white/12 bg-[#0E0608]/85 p-6 sm:p-10 lg:p-12"
            >
              {/* Top Live Progress Line */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/5">
                {isServicesAutoActive ? (
                  <div
                    key={`stage-prog-${activeService.key}`}
                    className="makido-progress-fill h-full w-full"
                    style={
                      {
                        backgroundColor: activeService.accent,
                        "--cycle-ms": `${SERVICES_CYCLE_MS}ms`,
                      } as React.CSSProperties
                    }
                  />
                ) : (
                  <div
                    className="h-full w-full opacity-45"
                    style={{ backgroundColor: activeService.accent }}
                  />
                )}
              </div>

              <div
                aria-hidden
                className="makido-god-rays pointer-events-none absolute right-[12%] top-1/2 h-[420px] w-[420px] rounded-full"
                style={{ "--ray-color": "rgba(90, 24, 35, 0.44)" } as React.CSSProperties}
              />

              <div
                key={activeService.key}
                className="kinetic-enter relative grid items-center gap-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-display text-5xl font-bold leading-none sm:text-6xl"
                      style={{ color: activeService.accent }}
                      dir="ltr"
                    >
                      {activeService.number}
                    </span>
                    <span className="h-px w-12 bg-white/20" />
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#9AA3A8] uppercase">
                      {lang === "ar" ? activeService.pillAr : activeService.pillEn}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold text-[#F6F3EE] sm:text-3xl lg:text-4xl">
                    {lang === "ar" ? activeService.titleAr : activeService.titleEn}
                  </h3>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A8B0B5] sm:text-base">
                    {lang === "ar" ? activeService.descAr : activeService.descEn}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {activeService.isAcademy ? (
                      <>
                        <Link
                          href="/academy"
                          className="inline-flex items-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3 text-sm font-semibold text-[#0A0506] transition hover:bg-white"
                        >
                          <span>{t("Explore Academy Courses", "استكشف كورسات الأكاديمية")}</span>
                          <ArrowIcon className="h-4 w-4" />
                        </Link>
                        <Link
                          href="/graduates"
                          className="makido-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                        >
                          {t("Graduates Portfolios", "بورتفوليو الخريجين")}
                        </Link>
                        <Link
                          href="/academy/feedback"
                          className="makido-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                        >
                          {t("Graduates Reviews", "آراء الخريجين")}
                        </Link>
                      </>
                    ) : (
                      <>
                        <a
                          href="#contact"
                          onClick={() => {
                            if (!selectedServices.includes(activeService.titleEn)) {
                              setSelectedServices((prev) => [...prev, activeService.titleEn]);
                            }
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3 text-sm font-semibold text-[#0A0506] transition hover:bg-white"
                        >
                          <span>{t("Request This Service", "اطلب هذه الخدمة")}</span>
                          <ArrowIcon className="h-4 w-4" />
                        </a>
                        <a
                          href="#industries"
                          className="makido-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                        >
                          {t("See Related Work", "شوف أعمالنا")}
                        </a>
                      </>
                    )}
                  </div>
                </div>

                {/* Right: 3D Glass Card + Service-Matched Micro-Visual */}
                <div className="lg:col-span-5" style={{ perspective: "900px" }}>
                  <div
                    className="makido-glass-3d rounded-2xl p-6"
                    style={{
                      transform: `rotateX(${tilt.rx * 0.75}deg) rotateY(${tilt.ry * 0.75}deg)`,
                    }}
                  >
                    <ServiceMicroVisual
                      serviceKey={activeService.key}
                      accent={activeService.accent}
                      graduateAvatars={graduateAvatars}
                      lang={lang}
                    />

                    <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                      <span className="text-xs font-medium text-[#9AA3A8]">
                        {lang === "ar"
                          ? activeService.metricLabelAr
                          : activeService.metricLabelEn}
                      </span>
                      <span
                        className="font-display text-3xl font-bold"
                        style={{ color: activeService.accent }}
                        dir="ltr"
                      >
                        {activeService.metricValue}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {(lang === "ar"
                        ? activeService.deliverablesAr
                        : activeService.deliverablesEn
                      ).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-[#E5E0E1]"
                        >
                          <span
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                            style={{ backgroundColor: `${activeService.accent}28` }}
                          >
                            <Check className="h-3 w-3" style={{ color: activeService.accent }} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Subtle Footer Hint */}
              <div className="relative mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4 text-[11px] text-[#8E969B]">
                <span>
                  {isServicesAutoActive
                    ? t(
                        "Auto-cycling · Hover any card to pause or scroll to switch",
                        "عرض تلقائي · وقّف الماوس للإيقاف أو اسكرول للتنقل بين الخدمات"
                      )
                    : t("Paused while inspecting", "متوقف مؤقتاً للمعاينة")}
                </span>
                <div className="flex items-center gap-1.5" dir="ltr">
                  {AGENCY_SERVICES.map((sv, idx) => (
                    <button
                      key={`dot-${sv.key}`}
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      aria-label={sv.titleEn}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeServiceIdx ? "w-6 bg-[#F6F3EE]" : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* ==================== 3. WORK BY BUSINESS INDUSTRY (6 SECTORS + ODOMETER) ==================== */}
      <section id="industries" className="overflow-x-clip border-t border-white/10 py-20 lg:py-28">
        <div className="makido-container">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                  <span className="makido-square-bullet" />
                  {t("OUR WORK BY INDUSTRY", "أعمالنا حسب نوع البيزنس")}
                </p>
                <h2 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE] sm:text-4xl">
                  {t(
                    "Choose Your Sector & See Real Results",
                    "اختار مجال بيزنسك وشوف شغلنا فيه"
                  )}
                </h2>
              </div>

              {highlightedInd && (
                <div className="inline-flex max-w-full items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#12080A]/90 px-4 py-3 sm:gap-5 sm:px-5 sm:py-3.5">
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-medium uppercase tracking-wider text-[#9AA3A8]">
                      {lang === "ar" ? highlightedInd.nameAr : highlightedInd.nameEn}
                    </div>
                    <div className="truncate text-xs text-[#C2C8CC]">
                      {lang === "ar"
                        ? highlightedInd.statLabelAr
                        : highlightedInd.statLabelEn}
                    </div>
                  </div>
                  <div className="font-display shrink-0 text-2xl font-bold text-[#F6F3EE] sm:text-4xl">
                    <OdometerValue value={highlightedInd.statValue} />
                  </div>
                </div>
              )}
            </div>
          </RevealOnScroll>

          {/* 6 Sleek Staggered Industry Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {industries.map((ind, idx) => (
              <RevealOnScroll key={ind.id} delayMs={idx * 55}>
                <Link
                  href={`/work/${ind.slug}`}
                  onMouseEnter={() => setActiveIndIdx(idx)}
                  onFocus={() => setActiveIndIdx(idx)}
                  className="makido-industry-card group flex min-w-0 max-w-full items-center gap-3 overflow-hidden rounded-2xl p-3 sm:gap-5 sm:p-4"
                >
                  <div className="relative h-18 w-22 shrink-0 overflow-hidden rounded-xl bg-[#190B0E] sm:h-24 sm:w-36">
                    <img
                      src={ind.coverImageUrl}
                      alt={lang === "ar" ? ind.nameAr : ind.nameEn}
                      className="thumb-layer h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display truncate text-base font-bold text-[#F6F3EE] sm:text-xl">
                      {lang === "ar" ? ind.nameAr : ind.nameEn}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#9AA3A8] sm:text-sm">
                      {lang === "ar" ? ind.subtitleAr : ind.subtitleEn}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#C2C8CC]">
                      <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5" dir="ltr">
                        {ind.worksCount === 1
                          ? t("1 Work", "عمل واحد")
                          : `${ind.worksCount} ${t("Works", "أعمال")}`}
                      </span>
                      {ind.reelsCount > 0 && (
                        <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-[#A8B0B5]">
                          {t("Reels 9:16", "ريلز 9:16")}
                        </span>
                      )}
                      <span className="rounded-full bg-[#5A1823]/75 px-2.5 py-0.5 text-[#F6F3EE]" dir="ltr">
                        {ind.statValue}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8A2536]/65 bg-[#5A1823]/30 text-[#F6F3EE] transition group-hover:border-[#F6F3EE]/60 group-hover:bg-[#5A1823] sm:h-10 sm:w-10">
                    <ChevronIcon className="h-4 w-4" />
                  </span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. PROCESS (AUTO-CYCLE 01–04 OVER 3D FLOOR) + CLIENT FEEDBACK ==================== */}
      <section className="relative overflow-hidden border-t border-white/10 py-20 lg:py-28">
        <div className="makido-container">
          <RevealOnScroll>
            <div
              ref={processStageRef}
              onMouseEnter={() => setProcessPaused(true)}
              onMouseLeave={() => setProcessPaused(false)}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D0507]/85 p-6 sm:p-10"
            >
              <div className="makido-perspective-stage pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden">
                <div className="makido-wireframe-floor h-64 w-full" />
                <div
                  aria-hidden
                  className="makido-floor-glow absolute bottom-2 left-1/2 h-24 w-72 -translate-x-1/2 rounded-full bg-[#5A1823]/55 blur-3xl"
                />
              </div>

              <div className="relative grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                    <span className="makido-square-bullet" />
                    {t("HOW WE WORK", "خطوات الشغل مع ماكيدو")}
                  </p>
                  <div key={activeStep.num} className="kinetic-enter mt-4">
                    <h3 className="font-display text-2xl font-bold text-[#F6F3EE] sm:text-3xl">
                      {lang === "ar" ? activeStep.titleAr : activeStep.titleEn}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0B5] sm:text-base">
                      {lang === "ar" ? activeStep.descAr : activeStep.descEn}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:col-span-7" dir="ltr">
                  {PROCESS_STEPS.map((step, idx) => {
                    const isActive = idx === activeStepIdx;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        onMouseEnter={() => setActiveStepIdx(idx)}
                        className={`group relative flex flex-col items-center overflow-hidden rounded-2xl border px-2 py-4 transition cursor-pointer sm:py-6 ${
                          isActive
                            ? "-translate-y-1 border-[#8A2536] bg-[#5A1823]/55 shadow-[0_0_30px_-8px_rgba(90,24,35,0.95)]"
                            : "border-white/10 bg-[#0A0506]/50 hover:border-white/25"
                        }`}
                      >
                        <span
                          className={`font-display text-3xl font-bold transition sm:text-5xl ${
                            isActive ? "text-[#F6F3EE]" : "text-white/28 group-hover:text-white/60"
                          }`}
                        >
                          {step.num}
                        </span>

                        <span className="mt-3 h-1 w-8 overflow-hidden rounded-full bg-white/10">
                          {isActive && !processPaused ? (
                            <span
                              key={`step-prog-${step.num}`}
                              className="makido-progress-fill block h-full w-full bg-[#F6F3EE]"
                              style={{ "--cycle-ms": `${PROCESS_CYCLE_MS}ms` } as React.CSSProperties}
                            />
                          ) : (
                            <span
                              className={`block h-full w-full transition ${
                                isActive ? "bg-[#F6F3EE]" : "bg-transparent"
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Client Feedback Strip */}
          {featuredReviews.length > 0 && (
            <div className="mt-20">
              <RevealOnScroll>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                      <span className="makido-square-bullet" />
                      {t("CLIENT FEEDBACK", "آراء عملاء الوكالة")}
                    </p>
                    <h2 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE]">
                      {t("Trusted By Growing Egyptian Brands", "ثقة أصحاب البراندات في شغل ماكيدو")}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href="/feedback"
                      className="makido-pill inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                    >
                      <span>{t("All Client Feedback", "كل آراء العملاء")}</span>
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/academy/feedback"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#A8B0B5] transition hover:border-white/40 hover:text-[#F6F3EE]"
                    >
                      <span>{t("Graduates Reviews", "آراء خريجي الكورسات")}</span>
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {featuredReviews.map((review, idx) => (
                  <RevealOnScroll key={review.id} delayMs={idx * 70}>
                    <article className="makido-card flex h-full flex-col justify-between rounded-2xl p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5 text-[#F6F3EE]">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star key={i} className="h-3.5 w-3.5 fill-current" />
                            ))}
                          </div>
                          {review.metricBadge && (
                            <span
                              className="rounded-full bg-[#5A1823]/75 px-3 py-0.5 text-[11px] font-semibold text-[#F6F3EE]"
                              dir="ltr"
                            >
                              {review.metricBadge}
                            </span>
                          )}
                        </div>

                        <Quote className="mt-4 h-5 w-5 text-white/20" />
                        <p className="mt-2 text-sm leading-relaxed text-[#D8D1D3]">
                          {lang === "ar" ? review.quoteAr : review.quoteEn}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-4">
                        <div className="font-display text-sm font-bold text-[#F6F3EE]">
                          {lang === "ar" ? review.authorNameAr : review.authorNameEn}
                        </div>
                        <div className="mt-0.5 text-xs text-[#9AA3A8]">
                          {lang === "ar" ? review.roleOrBrandAr : review.roleOrBrandEn}
                        </div>
                      </div>
                    </article>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ==================== 5. SPOTLIGHT SCOPE & SMART BUSINESS RECOMMENDER ==================== */}
      <section id="contact" className="relative overflow-hidden border-t border-white/10 py-20 lg:py-28">
        <div
          aria-hidden
          className="makido-spotlight-cone pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2"
        />

        <div className="makido-container relative">
          <RevealOnScroll>
            <div className="mx-auto max-w-4xl rounded-3xl border border-white/12 bg-[#0E0608]/92 p-6 sm:p-10">
              <div className="text-center">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                  <span className="makido-square-bullet" />
                  {t("START A PROJECT", "ابدأ مشروعك مع ماكيدو")}
                </p>
                <h2 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE] sm:text-4xl">
                  {t("Tell Us Your Business & What You Need", "اختار نوع بيزنسك والخدمات اللي محتاجها")}
                </h2>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-[#8A2536]/60 bg-[#5A1823]/25 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#F6F3EE]" />
                  <h3 className="font-display mt-3 text-xl font-bold text-[#F6F3EE]">
                    {t("Brief Received!", "تم استلام تفاصيل مشروعك بنجاح!")}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A8B0B5]">
                    {t(
                      "Our team will contact you shortly. Want an instant reply?",
                      "فريق ماكيدو هيتواصل معاك قريباً. تحب رد فوري على واتساب؟"
                    )}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppLink(whatsappBrief)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackEvent("Contact", { source: "scope_success_whatsapp" })}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3 text-sm font-semibold text-[#0A0506] hover:bg-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t("Send Brief on WhatsApp", "ابعت الملخص على واتساب")}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setLeadName("");
                        setLeadPhone("");
                        setLeadNotes("");
                      }}
                      className="makido-pill rounded-full px-5 py-3 text-xs font-semibold cursor-pointer"
                    >
                      {t("New Inquiry", "طلب جديد")}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleScopeSubmit} className="mt-8 space-y-6">
                  {/* Step 1: Business Type */}
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-[#C2C8CC]">
                      {t("1. Your Business Industry", "1. اختار نوع البيزنس")}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {industries.map((ind) => {
                        const active = selectedIndustry === ind.nameEn;
                        return (
                          <button
                            key={ind.slug}
                            type="button"
                            onClick={() => setSelectedIndustry(ind.nameEn)}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                              active ? "makido-pill-active" : "makido-pill"
                            }`}
                          >
                            {lang === "ar" ? ind.nameAr : ind.nameEn}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => setSelectedIndustry("Other Business")}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                          selectedIndustry === "Other Business"
                            ? "makido-pill-active"
                            : "makido-pill"
                        }`}
                      >
                        {t("Other", "مجال آخر")}
                      </button>
                    </div>
                  </div>

                  {/* Step 2: Services Needed */}
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-[#C2C8CC]">
                      {t("2. Services You Need", "2. الخدمات المطلوبة")}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {AGENCY_SERVICES.filter((s) => !s.isAcademy).map((sv) => {
                        const active = selectedServices.includes(sv.titleEn);
                        return (
                          <button
                            key={sv.key}
                            type="button"
                            onClick={() => toggleScopeService(sv.titleEn)}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                              active ? "makido-pill-active" : "makido-pill"
                            }`}
                          >
                            {lang === "ar" ? sv.pillAr : sv.pillEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Smart Tailored Recommendation Banner */}
                  <div className="flex items-start gap-3 rounded-2xl border border-[#8A2536]/45 bg-[#5A1823]/20 px-4 py-3.5 text-xs leading-relaxed text-[#E5E0E1] sm:text-sm">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9AA3A8]" />
                    <span>{smartRecommendation}</span>
                  </div>

                  {/* Step 3: Contact Info */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder={t("Your Name *", "الاسم بالكامل *")}
                      className="makido-input px-4 py-3 text-sm"
                    />
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder={t("WhatsApp / Phone (+20 10...)*", "رقم الواتساب / الموبايل *")}
                      className="makido-input px-4 py-3 text-sm"
                    />
                  </div>

                  <input
                    type="text"
                    value={leadNotes}
                    onChange={(e) => setLeadNotes(e.target.value)}
                    placeholder={t(
                      "Brand name or Instagram link (optional)",
                      "اسم البراند أو لينك الصفحة (اختياري)"
                    )}
                    className="makido-input px-4 py-3 text-sm"
                  />

                  {submitError && (
                    <p className="rounded-xl border border-red-500/40 bg-red-950/40 px-3.5 py-2 text-xs text-red-200">
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3.5 text-sm font-semibold text-[#0A0506] transition hover:bg-white disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      <span>{t("Request Custom Quote", "اطلب عرض سعر لبيزنسك")}</span>
                    </button>

                    <a
                      href={buildWhatsAppLink(whatsappBrief)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() =>
                        trackEvent("Contact", {
                          source: "scope_direct_whatsapp",
                          industry: selectedIndustry,
                        })
                      }
                      className="makido-pill inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{t("WhatsApp Direct", "واتساب مباشر")}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ==================== SHOWREEL MODAL (Swaps Instantly to Real MP4 When Added) ==================== */}
      {showreelOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setShowreelOpen(false)}
        >
          <div
            className="makido-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                  {t("MAKIDO PRODUCTION SHOWREEL", "شوريـل إنتاج ماكيدو")}
                </p>
                <h3 className="font-display mt-0.5 text-xl font-bold text-[#F6F3EE]">
                  {t("Commercial Reels, Ads & Visual Craft", "ريلز تجارية، إعلانات، وإخراج بصري")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowreelOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#F6F3EE] hover:bg-white/10 cursor-pointer"
                aria-label="Close showreel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {showreelVideoUrl ? (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                <video
                  src={showreelVideoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[65vh] w-full"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#120609]">
                  {activeShowreelSlide && (
                    <img
                      key={`modal-${activeShowreelSlide.slug}`}
                      src={activeShowreelSlide.coverImageUrl}
                      alt={activeShowreelSlide.nameEn}
                      className="makido-ken-burns h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-[#5A1823]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F6F3EE]">
                        {t("Visual Preview · Ready for Full Video", "معاينة بصرية · جاهز لربط فيديو الشوريل")}
                      </span>
                      <div className="font-display mt-2 text-lg font-bold text-[#F6F3EE]">
                        {activeShowreelSlide
                          ? lang === "ar"
                            ? activeShowreelSlide.nameAr
                            : activeShowreelSlide.nameEn
                          : "MAKIDO Studio"}
                      </div>
                    </div>
                    {activeShowreelSlide && (
                      <Link
                        href={`/work/${activeShowreelSlide.slug}`}
                        onClick={() => setShowreelOpen(false)}
                        className="rounded-full bg-[#F6F3EE] px-4 py-2 text-xs font-semibold text-[#0A0506] hover:bg-white"
                      >
                        {t("Open Sector Works →", "تصفح أعمال المجال ←")}
                      </Link>
                    )}
                  </div>
                </div>

                {/* Quick Sector Jump Strip inside Modal */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {showreelSlides.map((s, idx) => (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => setReelSlideIdx(idx)}
                      className={`overflow-hidden rounded-xl border p-2 text-left transition cursor-pointer ${
                        idx === reelSlideIdx
                          ? "border-[#8A2536] bg-[#5A1823]/40"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <img
                        src={s.coverImageUrl}
                        alt={s.nameEn}
                        className="h-14 w-full rounded-lg object-cover"
                      />
                      <div className="mt-1.5 truncate text-[11px] font-semibold text-[#F6F3EE]">
                        {lang === "ar" ? s.nameAr : s.nameEn}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
