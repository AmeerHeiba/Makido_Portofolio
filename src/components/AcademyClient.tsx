"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GraduationCap,
  Quote,
  Star,
} from "lucide-react";
import { MAKIDO_TRACKS } from "@/lib/brand";
import type { GraduateDTO, TestimonialDTO } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { GraduateCard } from "./GraduateCard";
import { InquiryForm } from "./InquiryForm";

interface AcademyClientProps {
  graduates: GraduateDTO[];
  graduateReviews: TestimonialDTO[];
}

export function AcademyClient({ graduates, graduateReviews }: AcademyClientProps) {
  const { lang, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [selectedTrack, setSelectedTrack] = useState<string>("Marketing");

  const featuredGrads = graduates.filter((g) => g.isFeatured).slice(0, 4);
  const displayGrads = featuredGrads.length > 0 ? featuredGrads : graduates.slice(0, 4);
  const topReviews = graduateReviews.slice(0, 3);

  return (
    <div className="makido-container py-12 lg:py-16">
      {/* Clean Academy Header */}
      <section className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#8A2536]/60 bg-[#5A1823]/35 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#F6F3EE] uppercase">
          <GraduationCap className="h-3.5 w-3.5 text-[#9AA3A8]" />
          <span>{t("MAKIDO ACADEMY · SERVICE 05", "أكاديمية ماكيدو · التدريب والكورسات")}</span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-bold text-[#F6F3EE] sm:text-5xl">
          {t(
            "Learn Inside a Real Marketing Agency",
            "اتعلّم عملياً داخل وكالة تسويق حقيقية"
          )}
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[#A8B0B5] sm:text-base">
          {t(
            "Practical cohorts in Marketing, Graphic Design, and Reel Making. Every graduate leaves with a verified portfolio hosted on MAKIDO and real client-ready projects.",
            "كورسات عملية 100% في التسويق الرقمي، تصميم الجرافيك، وصناعة الريلز — كل خريج بيتخرج ببورتفوليو معتمد على موقع ماكيدو ومشاريع حقيقية جاهزة لسوق العمل."
          )}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#book-course"
            className="inline-flex items-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3 text-sm font-semibold text-[#0A0506] transition hover:bg-white"
          >
            <span>{t("Reserve Your Seat", "احجز في الدفعة الجاية")}</span>
            <ArrowIcon className="h-4 w-4" />
          </a>
          <Link
            href="/graduates"
            className="makido-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
          >
            {t("Browse Graduates Portfolios", "تصفح بورتفوليو الخريجين")}
          </Link>
          <Link
            href="/academy/feedback"
            className="makido-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
          >
            {t("Graduates Course Reviews", "آراء الخريجين عن الكورسات")}
          </Link>
        </div>
      </section>

      {/* 3 Core Practical Tracks */}
      <section className="mt-16">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
          <span className="makido-square-bullet" />
          {t("3 CORE PRACTICAL TRACKS", "مسارات التدريب الثلاثة")}
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {MAKIDO_TRACKS.map((track) => {
            const active = selectedTrack === track.titleEn;
            return (
              <div
                key={track.key}
                className={`makido-card flex flex-col justify-between rounded-2xl p-6 ${
                  active ? "border-[#8A2536]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#9AA3A8]">
                    <span className="font-display text-lg font-bold text-[#F6F3EE]" dir="ltr">
                      {track.number}
                    </span>
                    <span className="rounded-full border border-white/15 px-3 py-1 text-[11px]">
                      {lang === "ar" ? track.durationAr : track.durationEn}
                    </span>
                  </div>

                  <h2 className="font-display mt-4 text-xl font-bold text-[#F6F3EE]">
                    {lang === "ar" ? track.titleAr : track.titleEn}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8B0B5] sm:text-sm">
                    {lang === "ar" ? track.descAr : track.descEn}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {(lang === "ar" ? track.outcomesAr : track.outcomesEn).map((o) => (
                      <li key={o} className="flex items-center gap-2 text-xs text-[#E5E0E1]">
                        <Check className="h-3.5 w-3.5 text-[#9AA3A8]" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 pt-2">
                  <a
                    href="#book-course"
                    onClick={() => setSelectedTrack(track.titleEn)}
                    className="rounded-full bg-[#5A1823] px-4 py-2 text-xs font-semibold text-[#F6F3EE] transition hover:bg-[#701E2C]"
                  >
                    {t("Book Track", "احجز المسار")}
                  </a>
                  <Link
                    href={`/graduates?track=${track.key}`}
                    className="text-xs font-medium text-[#A8B0B5] hover:text-[#F6F3EE]"
                  >
                    {t("See Graduates →", "شوف الخريجين ←")}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Graduates Preview */}
      {displayGrads.length > 0 && (
        <section className="mt-20 border-t border-white/10 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                <span className="makido-square-bullet" />
                {t("CERTIFIED TALENT", "خريجون معتمدون")}
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#F6F3EE] sm:text-3xl">
                {t("Featured Graduate Portfolios", "نماذج من بورتفوليو الخريجين")}
              </h2>
            </div>

            <Link
              href="/graduates"
              className="makido-pill inline-flex items-center gap-2 self-start rounded-full px-5 py-2 text-xs font-semibold"
            >
              <span>{t("All Graduates", "كل الخريجين")}</span>
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayGrads.map((grad) => (
              <GraduateCard key={grad.id} graduate={grad} />
            ))}
          </div>
        </section>
      )}

      {/* Graduates Feedback Preview */}
      {topReviews.length > 0 && (
        <section className="mt-20 border-t border-white/10 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
                <span className="makido-square-bullet" />
                {t("GRADUATES COURSE FEEDBACK", "آراء الخريجين عن الكورسات")}
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#F6F3EE] sm:text-3xl">
                {t("What Our Graduates Say", "تجارب خريجي أكاديمية ماكيدو")}
              </h2>
            </div>

            <Link
              href="/academy/feedback"
              className="makido-pill inline-flex items-center gap-2 self-start rounded-full px-5 py-2 text-xs font-semibold"
            >
              <span>{t("All Graduate Reviews", "كل آراء الخريجين")}</span>
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {topReviews.map((review) => (
              <article
                key={review.id}
                className="makido-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#F6F3EE]">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    {review.metricBadge && (
                      <span className="rounded-full bg-[#5A1823]/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#F6F3EE]">
                        {review.metricBadge}
                      </span>
                    )}
                  </div>
                  <Quote className="mt-4 h-5 w-5 text-white/20" />
                  <p className="mt-2 text-sm leading-relaxed text-[#D8D1D3]">
                    {lang === "ar" ? review.quoteAr : review.quoteEn}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <div className="font-display text-sm font-bold text-[#F6F3EE]">
                      {lang === "ar" ? review.authorNameAr : review.authorNameEn}
                    </div>
                    <div className="text-xs text-[#9AA3A8]">
                      {lang === "ar" ? review.roleOrBrandAr : review.roleOrBrandEn}
                    </div>
                  </div>
                  {review.graduateSlug && (
                    <Link
                      href={`/graduates/${review.graduateSlug}`}
                      className="text-xs font-semibold text-[#F6F3EE] underline decoration-[#8A2536] underline-offset-4 hover:text-[#9AA3A8]"
                    >
                      {t("Portfolio →", "البورتفوليو ←")}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Course Booking Form */}
      <section id="book-course" className="mt-20 border-t border-white/10 pt-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/12 bg-[#0E0608]/92 p-6 sm:p-10">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
            <span className="makido-square-bullet" />
            {t("JOIN THE NEXT COHORT", "احجز في الدفعة القادمة")}
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-[#F6F3EE] sm:text-3xl">
            {t("Book Your Academy Seat", "سجّل بياناتك لحجز الكورس")}
          </h2>

          <div className="mt-6">
            <InquiryForm
              key={selectedTrack}
              kind="course_booking"
              defaultTrackOrService={selectedTrack}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
