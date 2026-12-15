"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  GraduationCap,
  Play,
  Quote,
  Star,
  X,
} from "lucide-react";
import { MAKIDO_TRACKS } from "@/lib/brand";
import type { IndustryDTO, TestimonialDTO } from "@/lib/data";
import { resolveMediaEmbed } from "@/lib/media-embed";
import { useLanguage } from "@/lib/i18n";

interface FeedbackWallClientProps {
  audience: "client" | "graduate";
  testimonials: TestimonialDTO[];
  industries?: IndustryDTO[];
}

export function FeedbackWallClient({
  audience,
  testimonials,
  industries = [],
}: FeedbackWallClientProps) {
  const { lang, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [filterKey, setFilterKey] = useState<string>("all");
  const [zoomMedia, setZoomMedia] = useState<TestimonialDTO | null>(null);

  const filtered = useMemo(() => {
    if (filterKey === "all") return testimonials;
    if (audience === "client") {
      return testimonials.filter((item) => item.industrySlug === filterKey);
    }
    return testimonials.filter((item) => item.trackKey === filterKey);
  }, [testimonials, filterKey, audience]);

  const isClient = audience === "client";

  return (
    <div className="makido-container py-12 lg:py-16">
      {/* Header & Clean Dual Switcher */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
            <span className="makido-square-bullet" />
            {isClient
              ? t("CLIENT FEEDBACK · AGENCY REVIEWS", "آراء عملاء وكالة ماكيدو")
              : t("GRADUATES FEEDBACK · ACADEMY REVIEWS", "آراء وتجارب خريجي الكورسات")}
          </p>
          <h1 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE] sm:text-5xl">
            {isClient
              ? t("What Brand Owners Say About MAKIDO", "رأي أصحاب البراندات في شغل ماكيدو")
              : t("What Graduates Say About Our Courses", "تجارب الخريجين في كورسات وتدريبات ماكيدو")}
          </h1>
        </div>

        {/* Clean Switcher Between Agency Client Feedback & Graduate Course Feedback */}
        <div className="flex flex-wrap gap-2">
          <Link
            href="/feedback"
            className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
              isClient ? "makido-pill-active" : "makido-pill"
            }`}
          >
            {t("Agency Clients", "عملاء الوكالة")}
          </Link>
          <Link
            href="/academy/feedback"
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition ${
              !isClient ? "makido-pill-active" : "makido-pill"
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            {t("Academy Graduates", "خريجي الكورسات")}
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-7 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilterKey("all")}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
            filterKey === "all" ? "makido-pill-active" : "makido-pill"
          }`}
        >
          {t("All", "الكل")} ({testimonials.length})
        </button>

        {isClient
          ? industries.map((ind) => {
              const count = testimonials.filter((x) => x.industrySlug === ind.slug).length;
              if (count === 0) return null;
              return (
                <button
                  key={ind.slug}
                  type="button"
                  onClick={() => setFilterKey(ind.slug)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    filterKey === ind.slug ? "makido-pill-active" : "makido-pill"
                  }`}
                >
                  {lang === "ar" ? ind.nameAr : ind.nameEn} ({count})
                </button>
              );
            })
          : MAKIDO_TRACKS.map((tr) => {
              const count = testimonials.filter((x) => x.trackKey === tr.key).length;
              return (
                <button
                  key={tr.key}
                  type="button"
                  onClick={() => setFilterKey(tr.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    filterKey === tr.key ? "makido-pill-active" : "makido-pill"
                  }`}
                >
                  {lang === "ar" ? tr.titleAr : tr.titleEn} ({count})
                </button>
              );
            })}
      </div>

      {/* Reviews Grid */}
      {filtered.length > 0 ? (
        <div className="mt-9 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const quote = lang === "ar" ? item.quoteAr : item.quoteEn;
            const author = lang === "ar" ? item.authorNameAr : item.authorNameEn;
            const role = lang === "ar" ? item.roleOrBrandAr : item.roleOrBrandEn;
            const hasMedia = Boolean(item.mediaUrl || item.thumbnailUrl);

            return (
              <article
                key={item.id}
                className="makido-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  {/* Top Row: Rating + Metric */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#F6F3EE]">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>

                    {item.metricBadge && (
                      <span
                        className="rounded-full bg-[#5A1823]/75 px-3 py-0.5 text-[11px] font-semibold text-[#F6F3EE]"
                        dir="ltr"
                      >
                        {item.metricBadge}
                      </span>
                    )}
                  </div>

                  {/* Optional Screenshot or Video Thumbnail */}
                  {hasMedia && (item.format === "screenshot" || item.format === "video") && (
                    <button
                      type="button"
                      onClick={() => setZoomMedia(item)}
                      className="group relative mt-4 block w-full overflow-hidden rounded-xl border border-white/10 bg-black cursor-pointer"
                    >
                      <img
                        src={item.thumbnailUrl || item.mediaUrl || ""}
                        alt={author}
                        className="max-h-60 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      {item.format === "video" && (
                        <span className="absolute left-1/2 top-1/2 inline-flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6F3EE]/60 bg-[#0A0506]/75 text-[#F6F3EE]">
                          <Play className="h-4 w-4 fill-current" />
                        </span>
                      )}
                    </button>
                  )}

                  {quote && (
                    <>
                      <Quote className="mt-4 h-5 w-5 text-white/18" />
                      <p className="mt-2 text-sm leading-relaxed text-[#D8D1D3]">{quote}</p>
                    </>
                  )}
                </div>

                {/* Author Footer */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-3">
                    {item.graduateAvatarUrl && (
                      <img
                        src={item.graduateAvatarUrl}
                        alt={author}
                        className="h-9 w-9 rounded-full object-cover object-top"
                      />
                    )}
                    <div>
                      <div className="flex items-center gap-1.5 font-display text-sm font-bold text-[#F6F3EE]">
                        <span>{author}</span>
                        <BadgeCheck className="h-3.5 w-3.5 text-[#9AA3A8]" />
                      </div>
                      <div className="text-xs text-[#9AA3A8]">{role}</div>
                    </div>
                  </div>

                  {!isClient && item.graduateSlug && (
                    <Link
                      href={`/graduates/${item.graduateSlug}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#F6F3EE] underline decoration-[#8A2536] underline-offset-4 hover:text-[#9AA3A8]"
                    >
                      <span>{t("Portfolio", "البورتفوليو")}</span>
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </Link>
                  )}

                  {isClient && item.industrySlug && (
                    <Link
                      href={`/work/${item.industrySlug}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#A8B0B5] hover:text-[#F6F3EE]"
                    >
                      <span>{lang === "ar" ? item.industryNameAr : item.industryNameEn}</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="makido-card mt-10 rounded-2xl p-12 text-center text-sm text-[#9AA3A8]">
          {t("No reviews in this filter yet.", "لا توجد تقييمات في هذا التصنيف حالياً.")}
        </div>
      )}

      {/* Bottom Clean CTA */}
      <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/12 bg-[#11070A] p-7 sm:flex-row sm:items-center sm:p-9">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F6F3EE]">
            {isClient
              ? t("Ready to be our next success story?", "جاهز تكون قصة النجاح الجاية مع ماكيدو؟")
              : t("Want to join the next MAKIDO cohort?", "حابب تنضم للدفعة الجاية في أكاديمية ماكيدو؟")}
          </h2>
          <p className="mt-1 text-sm text-[#9AA3A8]">
            {isClient
              ? t("Tell us your business sector and get a custom plan.", "اختار مجال بيزنسك وهنجهزلك خطة واضحة.")
              : t("Explore all 3 practical tracks and reserve your seat.", "تصفح المسارات الثلاثة واحجز مكانك.")}
          </p>
        </div>

        <Link
          href={isClient ? "/#contact" : "/academy#book-course"}
          className="inline-flex items-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3 text-sm font-semibold text-[#0A0506] transition hover:bg-white"
        >
          <span>{isClient ? t("Start a Project", "ابدأ مشروعك") : t("Book a Course", "احجز كورس")}</span>
          <ArrowIcon className="h-4 w-4" />
        </Link>
      </div>

      {/* Screenshot / Video Zoom Lightbox */}
      {zoomMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setZoomMedia(null)}
        >
          <div
            className="makido-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="font-display text-base font-bold text-[#F6F3EE]">
                {lang === "ar" ? zoomMedia.authorNameAr : zoomMedia.authorNameEn}
              </div>
              <button
                type="button"
                onClick={() => setZoomMedia(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-[#F6F3EE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {(() => {
              const url = zoomMedia.mediaUrl || zoomMedia.thumbnailUrl || "";
              const embed = resolveMediaEmbed(url);
              if (zoomMedia.format === "video" && embed.isDirectVideo) {
                return (
                  <video
                    src={url}
                    controls
                    autoPlay
                    playsInline
                    className="mx-auto max-h-[70vh] rounded-2xl"
                  />
                );
              }
              if (zoomMedia.format === "video" && embed.embedUrl) {
                return (
                  <iframe
                    src={embed.embedUrl}
                    className="mx-auto h-[520px] w-full max-w-[360px] rounded-2xl border-0"
                    allowFullScreen
                  />
                );
              }
              return (
                <img
                  src={url}
                  alt={zoomMedia.authorNameEn}
                  className="mx-auto max-h-[72vh] rounded-2xl object-contain"
                />
              );
            })()}

            {zoomMedia.mediaUrl && zoomMedia.mediaUrl.startsWith("http") && (
              <div className="mt-4 text-right">
                <a
                  href={zoomMedia.mediaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="makido-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {t("Open Original", "فتح المصدر")}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
