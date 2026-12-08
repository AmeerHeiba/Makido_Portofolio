"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  ExternalLink,
  Facebook,
  Instagram,
  Play,
  Share2,
  X,
  Briefcase,
  Globe,
  MessageCircle,
} from "lucide-react";
import type { GraduateDTO, PortfolioItemDTO } from "@/lib/data";
import { resolveMediaEmbed } from "@/lib/media-embed";
import { MAKIDO_BRAND, buildWhatsAppLink } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";
import { formatCohort, getTrackLabel } from "./GraduateCard";
import { InquiryForm } from "./InquiryForm";

export function GraduateProfileClient({ graduate }: { graduate: GraduateDTO }) {
  const { lang, isRtl, t } = useLanguage();
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const [activeTab, setActiveTab] = useState<"all" | "campaign" | "reel" | "design">("all");
  const [copied, setCopied] = useState(false);
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [activeWork, setActiveWork] = useState<PortfolioItemDTO | null>(null);

  const displayName = lang === "ar" ? graduate.nameAr : graduate.nameEn;
  const displayRole = lang === "ar" ? graduate.roleAr : graduate.roleEn;
  const displayBio = lang === "ar" ? graduate.bioAr : graduate.bioEn;

  const filteredWorks = useMemo(() => {
    if (activeTab === "all") return graduate.portfolio;
    return graduate.portfolio.filter((item) => item.type === activeTab);
  }, [graduate.portfolio, activeTab]);

  const counts = useMemo(
    () => ({
      all: graduate.portfolio.length,
      campaign: graduate.portfolio.filter((i) => i.type === "campaign").length,
      reel: graduate.portfolio.filter((i) => i.type === "reel").length,
      design: graduate.portfolio.filter((i) => i.type === "design").length,
    }),
    [graduate.portfolio]
  );

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${displayName} — MAKIDO Certified Graduate`,
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore cancelled share
    }
  };

  const directWaUrl = buildWhatsAppLink(
    `مرحباً، شفت بورتفوليو (${displayName}) على موقع ماكيدو وحابب أتواصل بخصوص مشروع.`,
    graduate.whatsapp || MAKIDO_BRAND.whatsappNumber
  );

  return (
    <div className="makido-container py-10 lg:py-14">
      {/* Top Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/graduates"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A8B0B5] transition hover:text-[#F6F3EE] sm:text-sm"
        >
          <BackIcon className="h-4 w-4" />
          <span>{t("All Graduates", "كل الخريجين")}</span>
        </Link>

        <button
          type="button"
          onClick={handleShare}
          className="makido-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
          <span>
            {copied
              ? t("Portfolio Link Copied!", "تم نسخ لينك البورتفوليو!")
              : t("Share Portfolio", "مشاركة البورتفوليو")}
          </span>
        </button>
      </div>

      {/* Profile Header Banner Card */}
      <section className="makido-card relative overflow-hidden rounded-3xl border-b-2 border-b-[#5A1823] p-6 sm:p-8 xl:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Portrait */}
          <div className="lg:col-span-3">
            <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-2xl border border-white/15 bg-[#190B0E] sm:w-56 lg:w-full lg:max-w-[260px]">
              <img
                src={graduate.avatarUrl}
                alt={displayName}
                className="h-full w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>

          {/* Identity & Bio */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              {graduate.isCertified && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5A1823] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#F6F3EE] uppercase">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {t("MAKIDO CERTIFIED GRADUATE", "خريج معتمد من ماكيدو")}
                </span>
              )}
              <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] text-[#C2C8CC]">
                {formatCohort(graduate.cohort, lang)}
              </span>
            </div>

            <h1 className="font-display mt-3.5 text-3xl font-bold tracking-tight text-[#F6F3EE] sm:text-4xl xl:text-5xl">
              {displayName}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-[#D8D1D3] sm:text-base">{displayRole}</p>

            {/* Track Pills */}
            <div className="mt-3.5 flex flex-wrap gap-2">
              {graduate.tracks.map((tr) => (
                <Link
                  key={tr}
                  href={`/graduates?track=${tr}`}
                  className="makido-pill rounded-full px-3.5 py-1 text-xs font-medium"
                >
                  {getTrackLabel(tr, lang)}
                </Link>
              ))}
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A8B0B5] sm:text-base">
              {displayBio}
            </p>

            {/* Social Links (IG / FB / Behance) */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {graduate.instagramUrl && (
                <a
                  href={graduate.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#F6F3EE] transition hover:border-[#8A2536] hover:bg-[#5A1823]/55"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
              )}
              {graduate.facebookUrl && (
                <a
                  href={graduate.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#F6F3EE] transition hover:border-[#8A2536] hover:bg-[#5A1823]/55"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  Facebook
                </a>
              )}
              {graduate.behanceUrl && (
                <a
                  href={graduate.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#F6F3EE] transition hover:border-[#8A2536] hover:bg-[#5A1823]/55"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Behance
                </a>
              )}
            </div>
          </div>

          {/* Action CTAs — Hire Modal + Direct WhatsApp */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <button
              type="button"
              onClick={() => setHireModalOpen(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3.5 text-sm font-semibold text-[#0A0506] transition hover:bg-white cursor-pointer"
            >
              <Briefcase className="h-4 w-4" />
              <span>{t("Hire / Contact", "تواصل / توظيف")}</span>
            </button>

            <a
              href={directWaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#8A2536] bg-[#5A1823]/70 px-6 py-3 text-sm font-semibold text-[#F6F3EE] transition hover:bg-[#5A1823]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t("WhatsApp Direct", "واتساب مباشر")}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Showcase Tabs */}
      <section className="mt-12">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
          <h2 className="font-display flex items-center gap-2.5 text-2xl font-bold text-[#F6F3EE] xl:text-3xl">
            <span className="makido-square-bullet" />
            <span>{t("Portfolio Showcase", "معرض الأعمال")}</span>
          </h2>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "all", en: "All Work", ar: "كل الأعمال", count: counts.all },
                { key: "campaign", en: "Campaigns", ar: "حملات Marketing", count: counts.campaign },
                { key: "reel", en: "Reels", ar: "ريلز 9:16", count: counts.reel },
                { key: "design", en: "Designs", ar: "تصاميم Graphic", count: counts.design },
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
        </div>

        {/* Portfolio Grid — items-start + harmonious aspect ratios so ZERO empty voids appear */}
        {filteredWorks.length > 0 ? (
          <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((work) => {
              const title = lang === "ar" ? work.titleAr : work.titleEn;
              const desc = lang === "ar" ? work.descriptionAr : work.descriptionEn;
              const isReel = work.type === "reel";

              return (
                <article
                  key={work.id}
                  onClick={() => setActiveWork(work)}
                  className="makido-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl"
                >
                  {/* Visual Preview — balanced aspect-[4/5] for Reels and aspect-[4/3] for Campaigns/Designs */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#14080B] ${
                      isReel ? "aspect-[4/5]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={work.thumbnailUrl}
                      alt={title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0506]/90 via-[#0A0506]/15 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#0A0506]/82 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F6F3EE] backdrop-blur-md">
                        {work.type === "campaign"
                          ? t("Marketing", "ماركتنج")
                          : work.type === "reel"
                          ? t("Reel", "ريل")
                          : t("Design", "جرافيك")}
                      </span>

                      {work.viewsLabel ? (
                        <span className="rounded-full bg-[#5A1823]/92 px-3 py-1 text-[10px] font-semibold text-[#F6F3EE] backdrop-blur-md">
                          {work.viewsLabel}
                        </span>
                      ) : work.platform === "instagram" || work.platform === "facebook" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#0A0506]/82 px-3 py-1 text-[10px] font-medium text-[#F6F3EE] backdrop-blur-md">
                          {work.platform === "instagram" ? (
                            <Instagram className="h-3 w-3" />
                          ) : (
                            <Facebook className="h-3 w-3" />
                          )}
                          {work.platform === "instagram" ? "IG" : "FB"}
                        </span>
                      ) : null}
                    </div>

                    {/* Center Play Icon for Reels */}
                    {isReel && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-[#0A0506]/65 text-[#F6F3EE] backdrop-blur-md transition group-hover:scale-110 group-hover:bg-[#5A1823]/90">
                          <Play className="h-6 w-6 fill-current" />
                        </span>
                      </div>
                    )}

                    {/* Campaign Metrics Overlay */}
                    {work.metrics.length > 0 && (
                      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
                        {work.metrics.map((m) => (
                          <div
                            key={`${m.label}-${m.value}`}
                            className="rounded-xl border border-white/15 bg-[#0A0506]/88 px-3.5 py-1.5 backdrop-blur-md"
                          >
                            <div className="font-display text-sm font-bold text-[#F6F3EE]">
                              {m.value}
                            </div>
                            <div className="text-[10px] uppercase tracking-wider text-[#A8B0B5]">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Text */}
                  <div className="flex flex-col p-5">
                    <h3 className="font-display text-base font-bold text-[#F6F3EE] sm:text-lg">
                      {title}
                    </h3>
                    {desc && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A8B0B5] sm:text-sm">
                        {desc}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-[#F6F3EE]/90">
                      <span>
                        {isReel
                          ? t("Watch Reel", "مشاهدة الريل")
                          : t("Inspect Project", "عرض التفاصيل")}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#9AA3A8]" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="makido-card mt-8 rounded-2xl p-10 text-center text-sm text-[#9AA3A8]">
            {t("No projects added in this category yet.", "لا توجد أعمال مضافة في هذا القسم حالياً.")}
          </div>
        )}
      </section>

      {/* ==================== HIRE GRADUATE MODAL ==================== */}
      {hireModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setHireModalOpen(false)}
        >
          <div
            className="makido-card relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setHireModalOpen(false)}
              className="absolute top-5 right-5 rounded-full border border-white/15 p-1.5 text-[#9AA3A8] hover:text-[#F6F3EE] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="rounded-full bg-[#5A1823] px-3 py-1 text-[11px] font-semibold text-[#F6F3EE]">
              {t("Hire MAKIDO Certified Talent", "تعاقد مع خريج معتمد من ماكيدو")}
            </span>
            <h3 className="font-display mt-3 text-2xl font-bold text-[#F6F3EE]">
              {t(`Contact ${displayName}`, `تواصل مع ${displayName}`)}
            </h3>
            <p className="mt-1 mb-5 text-xs text-[#A8B0B5]">
              {t(
                "Send your project brief and connect directly via MAKIDO & WhatsApp.",
                "ابعت تفاصيل المشروع للتواصل السريع عبر ماكيدو والواتساب."
              )}
            </p>

            <InquiryForm
              kind="hire_graduate"
              graduateId={graduate.id}
              graduateName={graduate.nameEn}
              graduateWhatsapp={graduate.whatsapp || undefined}
            />
          </div>
        </div>
      )}

      {/* ==================== WORK / REEL LIGHTBOX MODAL ==================== */}
      {activeWork && (
        <WorkViewerModal work={activeWork} onClose={() => setActiveWork(null)} />
      )}
    </div>
  );
}

function WorkViewerModal({
  work,
  onClose,
}: {
  work: PortfolioItemDTO;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  const title = lang === "ar" ? work.titleAr : work.titleEn;
  const desc = lang === "ar" ? work.descriptionAr : work.descriptionEn;
  const mediaInfo = resolveMediaEmbed(work.mediaUrl);
  const isDirectVideo =
    work.mediaResourceType === "video" || mediaInfo.isDirectVideo;
  const hasSocialEmbed = Boolean(mediaInfo.embedUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="makido-card relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full border border-white/20 bg-[#0A0506]/80 p-2 text-[#F6F3EE] hover:bg-[#5A1823] cursor-pointer"
          aria-label="Close viewer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Media Display */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0506]">
          {isDirectVideo ? (
            <video
              src={work.mediaUrl}
              poster={work.thumbnailUrl}
              controls
              playsInline
              className="mx-auto max-h-[65vh] w-full bg-black"
            />
          ) : hasSocialEmbed && mediaInfo.embedUrl ? (
            <div className="flex flex-col items-center bg-[#0A0506] p-3">
              <iframe
                src={mediaInfo.embedUrl}
                title={title}
                className="h-[520px] w-full max-w-[380px] rounded-xl border-0 bg-black"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <img
              src={work.mediaUrl && work.mediaResourceType === "image" ? work.mediaUrl : work.thumbnailUrl}
              alt={title}
              className="mx-auto max-h-[62vh] w-full object-contain bg-[#0A0506]"
            />
          )}
        </div>

        {/* Work Metadata */}
        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <h3 className="font-display text-xl font-bold text-[#F6F3EE]">{title}</h3>
            {desc && <p className="mt-1.5 text-sm leading-relaxed text-[#A8B0B5]">{desc}</p>}

            {work.metrics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {work.metrics.map((m) => (
                  <div
                    key={`${m.label}-${m.value}`}
                    className="rounded-xl border border-[#5A1823] bg-[#5A1823]/25 px-3.5 py-2"
                  >
                    <div className="font-display text-base font-bold text-[#F6F3EE]">{m.value}</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#A8B0B5]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {work.mediaUrl && (
            <a
              href={work.mediaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F6F3EE] px-5 py-2.5 text-xs font-semibold text-[#0A0506] transition hover:bg-white"
            >
              {work.platform === "instagram" ? (
                <Instagram className="h-4 w-4" />
              ) : work.platform === "facebook" ? (
                <Facebook className="h-4 w-4" />
              ) : (
                <ExternalLink className="h-4 w-4" />
              )}
              <span>
                {work.platform === "instagram"
                  ? t("Open on Instagram", "افتح على إنستجرام")
                  : work.platform === "facebook"
                  ? t("Open on Facebook", "افتح على فيسبوك")
                  : t("Open Full Media", "فتح الرابط الأصلي")}
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
