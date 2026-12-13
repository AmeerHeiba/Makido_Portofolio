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
  GraduationCap,
  Loader2,
  MessageCircle,
  Pause,
  Play,
  Quote,
  Send,
  Star,
} from "lucide-react";
import {
  AGENCY_SERVICES,
  PROCESS_STEPS,
  buildWhatsAppLink,
} from "@/lib/brand";
import type { IndustryDTO, TestimonialDTO } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";

interface HomeClientProps {
  industries: IndustryDTO[];
  clientTestimonials: TestimonialDTO[];
  totalWorks: number;
  graduatesCount: number;
}

const SERVICES_CYCLE_MS = 4200;
const PROCESS_CYCLE_MS = 3600;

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

export function HomeClient({
  industries,
  clientTestimonials,
  totalWorks,
  graduatesCount,
}: HomeClientProps) {
  const { lang, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

  // Hero animated mount state (triggers smooth Odometer roll on load)
  const [heroMounted, setHeroMounted] = useState(false);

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

  // Trigger Hero Odometer roll right after mount
  useEffect(() => {
    const id = window.setTimeout(() => setHeroMounted(true), 120);
    return () => window.clearTimeout(id);
  }, []);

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

  const activeService = AGENCY_SERVICES[activeServiceIdx] ?? AGENCY_SERVICES[0];
  const highlightedInd = industries[activeIndIdx] ?? industries[0];
  const activeStep = PROCESS_STEPS[activeStepIdx] ?? PROCESS_STEPS[0];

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

  // Keep refs synced for non-passive native wheel listeners
  useEffect(() => {
    activeServiceIdxRef.current = activeServiceIdx;
  }, [activeServiceIdx]);

  useEffect(() => {
    activeStepIdxRef.current = activeStepIdx;
  }, [activeStepIdx]);

  // Native non-passive wheel stepping on Services stage (never traps page scroll at first/last item)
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

  // Native non-passive wheel stepping on Process stage (never traps page scroll at boundaries)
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
      {/* ==================== 1. COMPACT AGENCY-FIRST KINETIC HERO ==================== */}
      <section className="relative flex min-h-[calc(88vh-68px)] flex-col justify-center overflow-hidden">
        {/* Soft Breathing Ambient Aurora Accent Behind Hero */}
        <div
          aria-hidden
          className="makido-aurora-orb pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(158,42,61,0.22)_0%,rgba(90,24,35,0.08)_46%,transparent_72%)] blur-2xl"
        />

        <div className="makido-container relative py-14 sm:py-16 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy with Clean Staggered Reveal */}
            <div className="lg:col-span-7">
              <div className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#D8D1D3] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E04862] animate-pulse" />
                <span>
                  {t(
                    "MAKIDO · MARKETING & ADVERTISING AGENCY",
                    "ماكيدو · وكالة التسويق والإعلان"
                  )}
                </span>
              </div>

              <h1 className="hero-reveal-delay-1 font-display mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-[#F6F3EE] sm:text-5xl lg:text-6xl">
                {lang === "ar" ? (
                  <>
                    علامتك التجارية تستحق أن{" "}
                    <span className="bg-gradient-to-l from-[#F6F3EE] via-[#F3A8B6] to-[#E04862] bg-clip-text text-transparent">
                      تُرى وتبيع.
                    </span>
                  </>
                ) : (
                  <>
                    YOUR BRAND DESERVES{" "}
                    <span className="bg-gradient-to-r from-[#F6F3EE] via-[#F3A8B6] to-[#E04862] bg-clip-text text-transparent">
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
              <div className="hero-reveal-delay-3 mt-10 flex items-center gap-4">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#9AA3A8] uppercase transition hover:text-[#F6F3EE]"
                >
                  <span className="makido-scroll-bob inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 transition group-hover:border-[#E04862]/70">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                  <span>{t("Scroll to Services", "انزل لاستكشاف خدماتنا")}</span>
                </a>
              </div>
            </div>

            {/* Single Clean Floating 3D Glass Focal Card (Alive, Zero Clutter) */}
            <div className="hero-reveal-delay-2 lg:col-span-5">
              <div
                onMouseMove={handleStageMouseMove}
                onMouseLeave={resetTilt}
                className="relative mx-auto max-w-md lg:max-w-none"
                style={{ perspective: "900px" }}
              >
                <div
                  aria-hidden
                  className="makido-god-rays pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] rounded-full"
                  style={{ "--ray-color": "rgba(184, 41, 66, 0.26)" } as React.CSSProperties}
                />

                <div className="makido-float-slow">
                  <div
                    className="makido-glass-3d makido-sheen relative overflow-hidden rounded-3xl p-6 sm:p-8"
                    style={{
                      transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    }}
                  >
                    <div className="flex items-center justify-between text-xs text-[#9AA3A8]">
                      <span className="uppercase tracking-[0.18em]">
                        {t("AGENCY SNAPSHOT", "أرقام ماكيدو")}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5A1823]/75 px-3 py-1 text-[11px] font-semibold text-[#F6F3EE]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E04862] animate-pulse" />
                        {t("Egypt · 2026", "مصر · 2026")}
                      </span>
                    </div>

                    <div className="mt-7 grid grid-cols-3 gap-3 border-y border-white/10 py-6 text-center">
                      <div>
                        <div className="font-display text-2xl font-bold text-[#F6F3EE] sm:text-3xl" dir="ltr">
                          <OdometerValue value={heroMounted ? String(industries.length) : "0"} />
                        </div>
                        <div className="mt-1 text-[11px] text-[#9AA3A8]">
                          {t("Sectors", "مجالات")}
                        </div>
                      </div>
                      <div className="border-x border-white/10">
                        <div className="font-display text-2xl font-bold text-[#F6F3EE] sm:text-3xl" dir="ltr">
                          <OdometerValue value={heroMounted ? `${totalWorks}+` : "00+"} />
                        </div>
                        <div className="mt-1 text-[11px] text-[#9AA3A8]">
                          {t("Works", "أعمال")}
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-2xl font-bold text-[#F6F3EE] sm:text-3xl" dir="ltr">
                          <OdometerValue value={heroMounted ? `${graduatesCount}+` : "0+"} />
                        </div>
                        <div className="mt-1 text-[11px] text-[#9AA3A8]">
                          {t("Talents", "خريجين")}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 space-y-2.5">
                      <Link
                        href="/#industries"
                        className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#F6F3EE] transition hover:border-[#9E2A3D] hover:bg-[#5A1823]/30"
                      >
                        <span>{t("Browse Work by Business Type", "شوف شغلنا في نفس مجال بيزنسك")}</span>
                        <ChevronIcon className="h-4 w-4 text-[#9AA3A8] transition-transform group-hover:translate-x-0.5" />
                      </Link>

                      <Link
                        href="/academy"
                        className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#D8D1D3] transition hover:border-[#C98A4B]/70 hover:bg-[#C98A4B]/10"
                      >
                        <span className="inline-flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-[#C98A4B]" />
                          {t("MAKIDO Academy & Graduates", "أكاديمية ماكيدو وبورتفوليو الخريجين")}
                        </span>
                        <ChevronIcon className="h-4 w-4 text-[#9AA3A8] transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. KINETIC 3D SERVICES SHOWCASE (AUTO-CYCLE + HOVER PAUSE + WHEEL) ==================== */}
      <section
        id="services"
        className="relative overflow-x-clip border-t border-white/10 py-20 lg:py-28"
      >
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

            {/* Clean Clickable 01-05 Selector + Pause/Resume Pill */}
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
                title={servicesManualPause ? t("Resume auto-play", "تشغيل التبديل التلقائي") : t("Pause auto-play", "إيقاف التبديل التلقائي")}
                aria-label={servicesManualPause ? "Resume auto-play" : "Pause auto-play"}
              >
                {servicesManualPause ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              </button>
            </div>
          </div>

          {/* Kinetic Stage — Auto-Cycling + Mouse Wheel Stepping + Hover Pause */}
          <div
            ref={servicesStageRef}
            onMouseMove={handleStageMouseMove}
            className="relative mt-10 overflow-hidden rounded-3xl border border-white/12 bg-[#0E0608]/85 p-6 sm:p-10 lg:p-12"
          >
            {/* Thin Top Live Auto-Cycle Progress Line */}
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
              style={{ "--ray-color": `${activeService.accent}38` } as React.CSSProperties}
            />

            <div
              key={activeService.key}
              className="kinetic-enter relative grid items-center gap-10 lg:grid-cols-12"
            >
              {/* Left: Index + Title + Pitch + Clean CTA */}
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

                {/* Direct Actions */}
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

              {/* Right: Clean 3D Glass Deliverables Card */}
              <div className="lg:col-span-5" style={{ perspective: "900px" }}>
                <div
                  className="makido-glass-3d rounded-2xl p-6"
                  style={{
                    transform: `rotateX(${tilt.rx * 0.75}deg) rotateY(${tilt.ry * 0.75}deg)`,
                  }}
                >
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

            {/* Subtle Footer Hint: Hover to pause · Scroll wheel to switch */}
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
                      idx === activeServiceIdx ? "w-6 bg-[#E04862]" : "w-1.5 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. WORK BY BUSINESS INDUSTRY (6 SECTORS + ODOMETER) ==================== */}
      <section id="industries" className="overflow-x-clip border-t border-white/10 py-20 lg:py-28">
        <div className="makido-container">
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

            {/* Clean Odometer Metric Readout for Hovered/Active Sector */}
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
                <div className="font-display shrink-0 text-2xl font-bold text-[#E04862] sm:text-4xl">
                  <OdometerValue value={highlightedInd.statValue} />
                </div>
              </div>
            )}
          </div>

          {/* 6 Sleek Horizontal Industry Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {industries.map((ind, idx) => (
              <Link
                key={ind.id}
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
                  <div className="mt-2 flex items-center gap-2 text-[11px] font-medium text-[#C2C8CC]">
                    <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5" dir="ltr">
                      {ind.worksCount === 1
                        ? t("1 Work", "عمل واحد")
                        : `${ind.worksCount} ${t("Works", "أعمال")}`}
                    </span>
                    <span className="text-[#E04862]" dir="ltr">
                      {ind.statValue}
                    </span>
                  </div>
                </div>

                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8A2536]/60 bg-[#5A1823]/25 text-[#F6F3EE] transition group-hover:border-[#E04862] group-hover:bg-[#5A1823] sm:h-10 sm:w-10">
                  <ChevronIcon className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. PROCESS (AUTO-CYCLE 01–04 OVER 3D FLOOR) + CLIENT FEEDBACK ==================== */}
      <section className="relative overflow-hidden border-t border-white/10 py-20 lg:py-28">
        <div className="makido-container">
          {/* Compact 4-Step Kinetic Process with Auto-Cycling, Hover Pause & Wheel Control */}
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
                className="makido-floor-glow absolute bottom-2 left-1/2 h-24 w-72 -translate-x-1/2 rounded-full bg-[#D63B55]/25 blur-3xl"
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
                          ? "-translate-y-1 border-[#9E2A3D] bg-[#5A1823]/45 shadow-[0_0_30px_-8px_rgba(214,59,85,0.85)]"
                          : "border-white/10 bg-black/30 hover:border-white/25"
                      }`}
                    >
                      <span
                        className={`font-display text-3xl font-bold transition sm:text-5xl ${
                          isActive ? "text-[#F6F3EE]" : "text-white/28 group-hover:text-white/60"
                        }`}
                      >
                        {step.num}
                      </span>

                      {/* Animated Progress Bar Under Active Step */}
                      <span className="mt-3 h-1 w-8 overflow-hidden rounded-full bg-white/10">
                        {isActive && !processPaused ? (
                          <span
                            key={`step-prog-${step.num}`}
                            className="makido-progress-fill block h-full w-full bg-[#E04862]"
                            style={{ "--cycle-ms": `${PROCESS_CYCLE_MS}ms` } as React.CSSProperties}
                          />
                        ) : (
                          <span
                            className={`block h-full w-full transition ${
                              isActive ? "bg-[#E04862]" : "bg-transparent"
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

          {/* Client Feedback Strip */}
          {featuredReviews.length > 0 && (
            <div className="mt-20">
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

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {featuredReviews.map((review) => (
                  <article
                    key={review.id}
                    className="makido-card flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5 text-[#E04862]">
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
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ==================== 5. SPOTLIGHT SCOPE & BUSINESS-TYPE BUILDER ==================== */}
      <section id="contact" className="relative overflow-hidden border-t border-white/10 py-20 lg:py-28">
        <div
          aria-hidden
          className="makido-spotlight-cone pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2"
        />

        <div className="makido-container relative">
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
                    className="makido-pill inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t("WhatsApp Direct", "واتساب مباشر")}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
