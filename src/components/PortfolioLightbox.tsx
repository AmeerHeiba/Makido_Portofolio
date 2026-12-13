"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, X } from "lucide-react";
import type { PortfolioItemDTO } from "@/lib/data";
import { resolveMediaEmbed } from "@/lib/media-embed";
import { useLanguage } from "@/lib/i18n";

export function PortfolioLightbox({
  work,
  onClose,
}: {
  work: PortfolioItemDTO | null;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  if (!work) return null;

  const embed = resolveMediaEmbed(work.mediaUrl);
  const title = lang === "ar" ? work.titleAr : work.titleEn;
  const desc = lang === "ar" ? work.descriptionAr : work.descriptionEn;
  const isReel = work.type === "reel";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="makido-card relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9AA3A8]">
              {work.clientName && (
                <span className="rounded-full bg-[#5A1823]/70 px-2.5 py-0.5 font-semibold text-[#F6F3EE]">
                  {work.clientName}
                </span>
              )}
              {work.viewsLabel && (
                <span className="rounded-full border border-white/15 px-2.5 py-0.5" dir="ltr">
                  {work.viewsLabel}
                </span>
              )}
              {work.graduateSlug && work.graduateNameEn && (
                <Link
                  href={`/graduates/${work.graduateSlug}`}
                  className="underline decoration-[#8A2536] underline-offset-4 hover:text-[#F6F3EE]"
                >
                  {t("By", "بواسطة")}{" "}
                  {lang === "ar" ? work.graduateNameAr : work.graduateNameEn}
                </Link>
              )}
            </div>
            <h3 className="font-display mt-2 text-xl font-bold text-[#F6F3EE] sm:text-2xl">
              {title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#F6F3EE] hover:bg-white/10 cursor-pointer"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Native Video / IG-FB Embed / High-Res Image */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
          {embed.isDirectVideo ? (
            <video
              src={work.mediaUrl}
              poster={work.thumbnailUrl}
              controls
              autoPlay
              playsInline
              className={`mx-auto w-full ${
                isReel ? "max-h-[70vh] max-w-[380px]" : "max-h-[65vh]"
              }`}
            />
          ) : embed.embedUrl ? (
            <iframe
              src={embed.embedUrl}
              title={title}
              className={`mx-auto w-full border-0 ${
                isReel ? "h-[540px] max-w-[360px]" : "h-[460px]"
              }`}
              allowFullScreen
            />
          ) : (
            <img
              src={work.mediaUrl || work.thumbnailUrl}
              alt={title}
              className="mx-auto max-h-[65vh] w-full object-contain"
            />
          )}
        </div>

        {desc && (
          <p className="mt-4 text-sm leading-relaxed text-[#A8B0B5]">{desc}</p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {work.metrics.map((m, i) => (
              <span
                key={`${m.label}-${i}`}
                className="rounded-full border border-[#8A2536]/60 bg-[#5A1823]/30 px-3.5 py-1 text-xs font-semibold text-[#F6F3EE]"
                dir="ltr"
              >
                {m.label}: {m.value}
              </span>
            ))}
          </div>

          {work.mediaUrl && work.mediaUrl.startsWith("http") && (
            <a
              href={work.mediaUrl}
              target="_blank"
              rel="noreferrer"
              className="makido-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {t("Open Original Link", "فتح الرابط الأصلي")}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
