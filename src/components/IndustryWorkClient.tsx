"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
  Play,
  Share2,
  Sparkles,
  X,
} from "lucide-react";
import type { IndustryWithWorksDTO, PortfolioItemDTO } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";
import { trackEvent } from "@/lib/tracking";
import { PortfolioLightbox } from "./PortfolioLightbox";
import { InquiryForm, type IndustryOption } from "./InquiryForm";

interface IndustryWorkClientProps {
  industry: IndustryWithWorksDTO;
  allIndustries: IndustryOption[];
}

export function IndustryWorkClient({
  industry,
  allIndustries,
}: IndustryWorkClientProps) {
  const { lang, isRtl, t } = useLanguage();
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const [activeTab, setActiveTab] = useState<"all" | "reel" | "design" | "campaign">("all");
  const [activeWork, setActiveWork] = useState<PortfolioItemDTO | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    trackEvent("ViewContent", {
      content_category: "industry_portfolio",
      content_name: industry.nameEn,
    });
  }, [industry.nameEn]);

  const handleCopySectorLink = async () => {
    try {
      const url = typeof window !== "undefined" ? window.location.href : "";
      if (navigator.share) {
        await navigator.share({
          title: `${name} — MAKIDO Portfolio`,
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // ignore cancelled share
    }
  };

  const name = lang === "ar" ? industry.nameAr : industry.nameEn;
  const subtitle = lang === "ar" ? industry.subtitleAr : industry.subtitleEn;

  const counts = useMemo(
    () => ({
      all: industry.works.length,
      reel: industry.works.filter((w) => w.type === "reel").length,
      design: industry.works.filter((w) => w.type === "design").length,
      campaign: industry.works.filter((w) => w.type === "campaign").length,
    }),
    [industry.works]
  );

  const filtered = useMemo(() => {
    if (activeTab === "all") return industry.works;
    return industry.works.filter((w) => w.type === activeTab);
  }, [industry.works, activeTab]);

  const waUrl = buildWhatsAppLink(
    `مرحباً ماكيدو، شفت أعمالكم في مجال (${name}) وعايز أعمل شغل مشابه للبيزنس بتاعي.`
  );

  return (
    <div className="makido-container py-10 lg:py-14">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#industries"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A8B0B5] transition hover:text-[#F6F3EE] sm:text-sm"
        >
          <BackIcon className="h-4 w-4" />
          <span>{t("All Industries", "كل المجالات")}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopySectorLink}
            className="makido-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            {copiedLink ? <Check className="h-3.5 w-3.5 text-[#F6F3EE]" /> : <Share2 className="h-3.5 w-3.5" />}
            <span>
              {copiedLink
                ? t("Sector Link Copied!", "تم نسخ لينك المجال!")
                : t("Share Sector Link", "نسخ لينك المجال")}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="rounded-full bg-[#F6F3EE] px-5 py-2 text-xs font-semibold text-[#0A0506] transition hover:bg-white cursor-pointer sm:text-sm"
          >
            {t("Book Similar Project", "اطلب شغل مشابه")}
          </button>
        </div>
      </div>

      {/* Sector Hero Banner */}
      <section className="makido-card mt-6 overflow-hidden rounded-3xl p-6 sm:p-9">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
              <span className="makido-square-bullet" />
              {t("MAKIDO SECTOR PORTFOLIO", "أعمال ماكيدو في هذا المجال")}
            </p>
            <h1 className="font-display mt-2.5 text-3xl font-bold text-[#F6F3EE] sm:text-4xl lg:text-5xl">
              {name}
            </h1>
            {subtitle && (
              <p className="mt-2.5 max-w-2xl text-sm text-[#A8B0B5] sm:text-base">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/35 p-5 lg:col-span-4">
            <div>
              <div className="text-xs text-[#9AA3A8]">
                {lang === "ar" ? industry.statLabelAr : industry.statLabelEn}
              </div>
              <div className="mt-1 text-xs text-[#C2C8CC]">
                {industry.worksCount === 1
                  ? t("1 Verified Work", "عمل موثّق واحد")
                  : `${industry.worksCount} ${t("Verified Works", "أعمال موثّقة")}`}
              </div>
            </div>
            <div className="font-display text-3xl font-bold text-[#F6F3EE] sm:text-4xl" dir="ltr">
              {industry.statValue}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Pills */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { key: "all", en: "All Work", ar: "كل الأعمال", count: counts.all },
              { key: "reel", en: "Reels 9:16", ar: "ريلز 9:16", count: counts.reel },
              { key: "design", en: "Designs", ar: "تصاميم", count: counts.design },
              { key: "campaign", en: "Campaigns", ar: "حملات إعلانية", count: counts.campaign },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer sm:text-sm ${
                activeTab === tab.key ? "makido-pill-active" : "makido-pill"
              }`}
            >
              {t(tab.en, tab.ar)} ({tab.count})
            </button>
          ))}
        </div>

        {/* Quick Industry Switcher */}
        <div className="flex flex-wrap gap-1.5">
          {allIndustries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/work/${ind.slug}`}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                ind.slug === industry.slug
                  ? "bg-white/15 text-[#F6F3EE]"
                  : "text-[#9AA3A8] hover:text-[#F6F3EE]"
              }`}
            >
              {lang === "ar" ? ind.nameAr : ind.nameEn}
            </Link>
          ))}
        </div>
      </div>

      {/* Works Grid — Native Aspect Ratios + items-start so ZERO empty voids */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((work) => {
            const title = lang === "ar" ? work.titleAr : work.titleEn;
            const desc = lang === "ar" ? work.descriptionAr : work.descriptionEn;
            const isReel = work.type === "reel";

            return (
              <article
                key={work.id}
                onClick={() => setActiveWork(work)}
                className="makido-card group cursor-pointer overflow-hidden rounded-2xl"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#190B0E] ${
                    isReel ? "aspect-[9/14]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={work.thumbnailUrl}
                    alt={title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0506]/90 via-transparent to-black/20" />

                  {isReel && (
                    <span className="absolute left-1/2 top-1/2 inline-flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6F3EE]/60 bg-[#0A0506]/70 text-[#F6F3EE] backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-[#5A1823]">
                      <Play className="h-5 w-5 fill-current" />
                    </span>
                  )}

                  {work.clientName && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#0A0506]/80 px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] backdrop-blur-sm">
                      {work.clientName}
                    </span>
                  )}

                  {work.viewsLabel && (
                    <span
                      className="absolute bottom-3 right-3 rounded-full bg-[#5A1823]/90 px-2.5 py-1 text-[11px] font-semibold text-[#F6F3EE]"
                      dir="ltr"
                    >
                      {work.viewsLabel}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-[#F6F3EE] sm:text-lg">
                    {title}
                  </h3>
                  {desc && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A8B0B5] sm:text-sm">
                      {desc}
                    </p>
                  )}

                  {work.metrics.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {work.metrics.map((m, idx) => (
                        <span
                          key={`${m.label}-${idx}`}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#F6F3EE]"
                          dir="ltr"
                        >
                          {m.label}: {m.value}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="makido-card mt-8 rounded-2xl p-12 text-center">
          <p className="text-sm text-[#9AA3A8]">
            {t(
              "No items in this category yet. Check other tabs or upload new works from Admin.",
              "لا توجد أعمال في هذا التصنيف حالياً. جرّب تصنيف آخر أو أضف أعمال جديدة من لوحة التحكم."
            )}
          </p>
        </div>
      )}

      {/* Sector-Specific Conversion Strip */}
      <section className="mt-14 rounded-3xl border border-[#8A2536]/45 bg-gradient-to-r from-[#22090F] via-[#120608] to-[#1D080D] p-7 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#9AA3A8] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {name}
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#F6F3EE] sm:text-3xl">
              {t(
                `Own a business in ${industry.nameEn}? Let's scale your brand.`,
                `عندك بيزنس في مجال ${industry.nameAr}؟ خلّينا نكبر مبيعاتك.`
              )}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="rounded-full bg-[#F6F3EE] px-6 py-3 text-sm font-semibold text-[#0A0506] transition hover:bg-white cursor-pointer"
            >
              {t("Request Sector Quote", "اطلب عرض سعر")}
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent("Contact", {
                  source: "sector_whatsapp",
                  industry: industry.nameEn,
                })
              }
              className="makido-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4" />
              {t("WhatsApp MAKIDO", "تواصل واتساب")}
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <PortfolioLightbox work={activeWork} onClose={() => setActiveWork(null)} />

      {/* Quote Modal */}
      {quoteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setQuoteOpen(false)}
        >
          <div
            className="makido-card relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#9AA3A8] uppercase">
                  {name}
                </p>
                <h3 className="font-display text-xl font-bold text-[#F6F3EE]">
                  {t("Request a Custom Agency Quote", "اطلب عرض سعر مخصص لبيزنسك")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuoteOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#F6F3EE] hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <InquiryForm
              kind="agency_service"
              defaultBusinessIndustry={industry.nameEn}
              industries={allIndustries}
            />
          </div>
        </div>
      )}
    </div>
  );
}
