"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Sparkles,
  Check,
  Instagram,
  Facebook,
  Phone,
} from "lucide-react";
import { AGENCY_SERVICES, MAKIDO_BRAND, MAKIDO_TRACKS } from "@/lib/brand";
import type { GraduateDTO } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { GraduateCard } from "./GraduateCard";
import { InquiryForm } from "./InquiryForm";

interface HomeClientProps {
  graduates: GraduateDTO[];
  totalWorks: number;
}

export function HomeClient({ graduates, totalWorks }: HomeClientProps) {
  const { lang, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [selectedService, setSelectedService] = useState<string>("Social Media Management");
  const [selectedCourse, setSelectedCourse] = useState<string>("Marketing");

  const featuredGraduates = graduates.filter((g) => g.isFeatured).slice(0, 4);
  const displayGraduates =
    featuredGraduates.length > 0 ? featuredGraduates : graduates.slice(0, 4);

  return (
    <div className="relative">
      {/* ==================== HERO SECTION (Full-Viewport Balanced on Wide Screens) ==================== */}
      <section className="relative flex min-h-[calc(100vh-76px)] flex-col justify-center">
        <div className="makido-container py-12 lg:py-16 xl:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="makido-pill inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase">
                <span className="makido-square-bullet" />
                <span>{t("MAKIDO ACADEMY & TALENT HUB", "أكاديمية ماكيدو ومنصة الخريجين")}</span>
              </div>

              <h1 className="font-display mt-6 text-4xl font-bold leading-[1.06] tracking-tight text-[#F6F3EE] sm:text-5xl xl:text-6xl 2xl:text-[4.2rem]">
                {t(
                  "MEET THE NEXT WAVE OF CREATIVE TALENT",
                  "تعرّف على الجيل الجديد من المواهب الإبداعية"
                )}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A8B0B5] sm:text-lg xl:text-xl xl:leading-relaxed">
                {t(
                  "Discover certified portfolios from MAKIDO graduates in Marketing, Graphic Design, and Reel Making — because ",
                  "استكشف البورتفوليو المعتمد لخريجي أكاديمية ماكيدو في الماركتنج، الجرافيك، وصناعة الريلز — لأن "
                )}
                <span className="font-medium text-[#F6F3EE]">
                  {t(MAKIDO_BRAND.sloganEn, MAKIDO_BRAND.sloganAr)}.
                </span>
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/graduates"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#8A2536] bg-[#5A1823] px-8 py-4 text-sm font-semibold text-[#F6F3EE] shadow-[0_0_32px_-5px_rgba(90,24,35,0.95)] transition hover:bg-[#701E2C] xl:text-base"
                >
                  <span>{t("Explore Portfolios", "تصفح بورتفوليو الخريجين")}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>

                <Link
                  href="/#courses"
                  className="makido-pill inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold xl:text-base"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{t("Book a Course", "احجز كورس")}</span>
                </Link>
              </div>

              {/* Official Brand Pill Tags (from Makido Banner) */}
              <div className="mt-9 flex flex-wrap items-center gap-2.5">
                {AGENCY_SERVICES.map((sv) => (
                  <a
                    key={sv.key}
                    href="#services"
                    className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium text-[#F6F3EE]/85 transition hover:border-[#F6F3EE] hover:bg-[#5A1823]/45"
                  >
                    {lang === "ar" ? sv.pillAr : sv.pillEn}
                  </a>
                ))}
              </div>
            </div>

            {/* Hero Bento Creative Collage — moody studio lighting matching official brand */}
            <div className="relative lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                {/* Tall Left Card: Videography / Reel Making */}
                <div className="relative col-span-6 overflow-hidden rounded-2xl border border-white/15 bg-[#12080A] shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80"
                    alt="MAKIDO Reel Making & Commercial Video Production"
                    className="h-[360px] w-full object-cover object-center sm:h-[430px] xl:h-[490px]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0506]/90 via-[#5A1823]/20 to-[#0A0506]/30" />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#0A0506]/88 px-3.5 py-2.5 backdrop-blur-md">
                    <span className="makido-square-bullet" />
                    <div>
                      <div className="font-display text-sm font-bold text-[#F6F3EE]" dir="ltr">
                        {Math.max(graduates.length, 6)}+ {t("Talents", "مواهب")}
                      </div>
                      <div className="text-[11px] text-[#9AA3A8]">
                        {t("Certified Graduates", "خريجين معتمدين")}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Stacked 2 Cards */}
                <div className="col-span-6 flex flex-col gap-4">
                  <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#12080A] shadow-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80"
                      alt="MAKIDO Graphic Design & Creative Studio"
                      className="h-[172px] w-full object-cover object-center sm:h-[207px] xl:h-[237px]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0506]/88 via-[#5A1823]/15 to-transparent" />
                    <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A0506]/88 px-3.5 py-2 backdrop-blur-md">
                      <span className="makido-square-bullet" />
                      <span className="text-xs font-semibold text-[#F6F3EE]">
                        {t("3 Core Tracks", "3 مسارات عملية")}
                      </span>
                    </div>
                  </div>

                  <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#12080A] shadow-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
                      alt="MAKIDO Marketing Strategy Team"
                      className="h-[172px] w-full object-cover object-center sm:h-[207px] xl:h-[237px]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0506]/90 via-[#5A1823]/20 to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A0506]/88 px-3.5 py-2 backdrop-blur-md">
                      <span className="makido-square-bullet" />
                      <span className="text-xs font-semibold text-[#F6F3EE]" dir="ltr">
                        {totalWorks}+ {t("Verified Works", "أعمال موثّقة")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== 3 COURSE TRACKS STRIP ==================== */}
          <div className="mt-14 grid gap-5 md:grid-cols-3 xl:mt-16">
            {MAKIDO_TRACKS.map((track) => {
              const countInTrack = graduates.filter((g) => g.tracks.includes(track.key)).length;
              return (
                <Link
                  key={track.key}
                  href={`/graduates?track=${track.key}`}
                  className="makido-card group relative flex flex-col justify-between rounded-2xl p-6 xl:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-sm font-bold tracking-wider text-[#A8B0B5]">
                        <span className="text-[#A83246]">{track.number}</span> /{" "}
                        {lang === "ar" ? track.titleAr : track.titleEn.toUpperCase()}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[11px] font-medium text-[#C2C8CC]">
                        {countInTrack} {t("Graduates", "خريج")}
                      </span>
                    </div>
                    <h2 className="font-display mt-3.5 text-xl font-bold text-[#F6F3EE] xl:text-2xl">
                      {lang === "ar" ? track.titleAr : track.titleEn}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8B0B5]">
                      {lang === "ar" ? track.shortAr : track.shortEn}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F6F3EE] transition group-hover:text-white">
                    <span>{t("Browse Portfolios", "استعرض الخريجين")}</span>
                    <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== FEATURED GRADUATES ==================== */}
      <section className="border-t border-white/8 py-20 xl:py-24">
        <div className="makido-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                <span className="makido-square-bullet" />
                {t("MAKIDO CERTIFIED PORTFOLIOS", "بورتفوليو خريجي ماكيدو")}
              </p>
              <h2 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE] sm:text-4xl xl:text-[2.75rem]">
                {t("Featured Graduates", "أبرز خريجي الأكاديمية")}
              </h2>
            </div>

            <Link
              href="/graduates"
              className="makido-pill inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold sm:text-sm"
            >
              <span>{t("View All Graduates", "عرض كل الخريجين")}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayGraduates.map((grad) => (
              <GraduateCard key={grad.id} graduate={grad} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== AGENCY SERVICES SECTION ==================== */}
      <section id="services" className="border-t border-white/8 py-20 xl:py-24">
        <div className="makido-container">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
              <span className="makido-square-bullet" />
              {t("MAKIDO AGENCY SERVICES", "خدمات وكالة ماكيدو للتسويق والإعلان")}
            </p>
            <h2 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE] sm:text-4xl xl:text-[2.75rem]">
              {t(
                "Full-Stack Marketing & Advertising For Ambitious Brands",
                "حلول تسويق وإعلان متكاملة تخلي براندك يتشاف ويبيع"
              )}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#A8B0B5] sm:text-base xl:text-lg">
              {t(
                "Beyond training creative talent, MAKIDO partners directly with businesses for Social Media, Branding, Paid Advertising, and high-converting Reels production.",
                "بجانب تدريب الكوادر الإبداعية، وكالة ماكيدو بتشتغل مباشرة مع البراندات في إدارة السوشيال ميديا، الهوية البصرية، الإعلانات الممولة، وإنتاج الريلز التجارية."
              )}
            </p>
          </div>

          <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AGENCY_SERVICES.map((sv) => {
              const active = selectedService === sv.titleEn;
              return (
                <div
                  key={sv.key}
                  onClick={() => setSelectedService(sv.titleEn)}
                  className={`makido-card flex cursor-pointer flex-col justify-between rounded-2xl p-6 xl:p-7 ${
                    active ? "border-[#9E2A3D] ring-1 ring-[#5A1823]" : ""
                  }`}
                >
                  <div>
                    <span className="makido-pill inline-block rounded-full px-3.5 py-1 text-xs font-medium">
                      {lang === "ar" ? sv.pillAr : sv.pillEn}
                    </span>
                    {/* Uniform min-height so all 4 cards align horizontally in both EN & AR */}
                    <h3 className="font-display mt-4 min-h-[3.5rem] text-lg font-bold leading-snug text-[#F6F3EE] xl:text-xl">
                      {lang === "ar" ? sv.titleAr : sv.titleEn}
                    </h3>
                    <p className="mt-2 min-h-[4.5rem] text-xs leading-relaxed text-[#A8B0B5] sm:text-sm">
                      {lang === "ar" ? sv.descAr : sv.descEn}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                      {(lang === "ar" ? sv.deliverablesAr : sv.deliverablesEn).map((d) => (
                        <li key={d} className="flex items-center gap-2.5 text-xs text-[#F6F3EE]/90">
                          <span className="makido-square-bullet" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedService(sv.titleEn);
                      document.getElementById("agency-quote-box")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 w-full rounded-full border border-white/25 py-2.5 text-xs font-semibold text-[#F6F3EE] transition hover:border-[#8A2536] hover:bg-[#5A1823] cursor-pointer"
                  >
                    {t("Request This Service", "اطلب هذه الخدمة")}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Agency Quote Box */}
          <div
            id="agency-quote-box"
            className="makido-card mt-12 grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12 xl:p-10"
          >
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#5A1823] px-3.5 py-1 text-xs font-semibold text-[#F6F3EE]">
                <Sparkles className="h-3.5 w-3.5" />
                {t("Work With MAKIDO", "ابدأ مع وكالة ماكيدو")}
              </span>
              <h3 className="font-display mt-4 text-2xl font-bold text-[#F6F3EE] xl:text-3xl">
                {t(
                  "Need a Campaign, Brand Identity, or Reels?",
                  "محتاج حملة إعلانية أو هوية بصرية أو ريلز؟"
                )}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0B5]">
                {t(
                  "Drop your brand details and our agency directors will prepare a tailored growth plan and quotation.",
                  "سيب بيانات مشروعك وفريق ماكيدو هيتواصل معاك بخطة شغل وعرض سعر مناسب لميزانيتك وأهدافك."
                )}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-[#9AA3A8]">
                <a
                  href={MAKIDO_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-[#F6F3EE] hover:underline"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 text-[#9AA3A8]" />
                  <span>{MAKIDO_BRAND.phoneDisplay}</span>
                </a>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={MAKIDO_BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#C2C8CC] hover:text-[#F6F3EE]"
                  >
                    <Instagram className="h-4 w-4" /> @makido_agency
                  </a>
                  <a
                    href={MAKIDO_BRAND.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#C2C8CC] hover:text-[#F6F3EE]"
                  >
                    <Facebook className="h-4 w-4" /> Makido Facebook
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm
                key={selectedService}
                kind="agency_service"
                defaultTrackOrService={selectedService}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ACADEMY COURSE BOOKING SECTION ==================== */}
      <section id="courses" className="border-t border-white/8 py-20 xl:py-24">
        <div className="makido-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                <span className="makido-square-bullet" />
                {t("MAKIDO CREATIVE ACADEMY", "أكاديمية ماكيدو للتدريب العملي")}
              </p>
              <h2 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE] sm:text-4xl xl:text-[2.75rem]">
                {t(
                  "Join Our Next Cohort & Graduate With a Real Portfolio",
                  "احجز في الدفعة الجاية وتخرّج ببورتفوليو حقيقي على الموقع"
                )}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[#A8B0B5] sm:text-base">
                {t(
                  "Every MAKIDO graduate earns a verified profile page on this platform to showcase their real campaigns, graphic designs, and reels to clients & agencies.",
                  "كل خريج من كورسات ماكيدو بيحصل على صفحة بورتفوليو معتمدة هنا على الموقع يقدر يبعت لينكها لأي عميل أو شركة توظيف."
                )}
              </p>

              <div className="mt-8 space-y-4">
                {MAKIDO_TRACKS.map((track) => {
                  const isSelected = selectedCourse === track.titleEn;
                  return (
                    <div
                      key={track.key}
                      onClick={() => setSelectedCourse(track.titleEn)}
                      className={`makido-card cursor-pointer rounded-2xl p-5 sm:p-6 ${
                        isSelected ? "border-[#9E2A3D] bg-[#5A1823]/25" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-[#F6F3EE]">
                          <span className="text-[#A83246]">{track.number} / </span>
                          {lang === "ar" ? track.titleAr : track.titleEn}
                        </h3>
                        <span className="rounded-full border border-white/20 bg-white/5 px-3 py-0.5 text-[11px] text-[#C2C8CC]">
                          {lang === "ar" ? track.durationAr : track.durationEn}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#A8B0B5] sm:text-sm">
                        {lang === "ar" ? track.descAr : track.descEn}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-3.5">
                        {(lang === "ar" ? track.outcomesAr : track.outcomesEn).map((o) => (
                          <span
                            key={o}
                            className="inline-flex items-center gap-1.5 text-xs text-[#F6F3EE]/90"
                          >
                            <Check className="h-3.5 w-3.5 text-[#A83246]" />
                            {o}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="makido-card sticky top-24 rounded-3xl p-6 sm:p-8 xl:p-10">
                <div className="mb-6 border-b border-white/10 pb-5">
                  <span className="rounded-full bg-[#5A1823] px-3.5 py-1 text-[11px] font-semibold text-[#F6F3EE]">
                    {t("Limited Seats Per Cohort", "الأماكن محدودة لكل دفعة")}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-bold text-[#F6F3EE] xl:text-3xl">
                    {t("Book Your Course Seat", "سجّل لحجز الكورس")}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#A8B0B5] sm:text-sm">
                    {t(
                      "Register below to get syllabus details, dates, and early-bird pricing directly from MAKIDO.",
                      "سجّل بياناتك وهنبعتلك محتوى الكورس، المواعيد، وسعر الحجز المبكر مباشرة."
                    )}
                  </p>
                </div>

                <InquiryForm
                  key={selectedCourse}
                  kind="course_booking"
                  defaultTrackOrService={selectedCourse}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
