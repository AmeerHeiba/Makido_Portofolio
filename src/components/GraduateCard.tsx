"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Instagram, Facebook, Play, BadgeCheck } from "lucide-react";
import type { GraduateDTO } from "@/lib/data";
import { MAKIDO_TRACKS, type TrackKey } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";

export function getTrackLabel(key: TrackKey, lang: "en" | "ar"): string {
  const found = MAKIDO_TRACKS.find((t) => t.key === key);
  if (!found) return key;
  return lang === "ar" ? found.titleAr : found.titleEn;
}

export function formatCohort(cohort: string, lang: "en" | "ar"): string {
  if (lang === "ar") {
    return cohort.replace(/^Cohort\s*/i, "الدفعة ");
  }
  return cohort;
}

export function GraduateCard({ graduate }: { graduate: GraduateDTO }) {
  const { lang, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const displayName = lang === "ar" ? graduate.nameAr : graduate.nameEn;
  const displayRole = lang === "ar" ? graduate.roleAr : graduate.roleEn;
  const previewItems = graduate.portfolio.slice(0, 3);

  return (
    <article className="makido-card group flex flex-col overflow-hidden rounded-2xl p-4 sm:p-5">
      {/* Studio Portrait — balanced 4:3 frame with 50%/22% focal point so faces never crop */}
      <Link
        href={`/graduates/${graduate.slug}`}
        className="relative mb-4 block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#190B0E]"
      >
        <img
          src={graduate.avatarUrl}
          alt={displayName}
          className="h-full w-full object-cover object-[50%_22%] transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0506]/92 via-[#0A0506]/18 to-transparent" />

        {graduate.isCertified && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#5A1823]/92 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F6F3EE] uppercase backdrop-blur-md">
            <BadgeCheck className="h-3 w-3 text-[#F6F3EE]" />
            {t("Certified", "معتمد")}
          </span>
        )}

        <span className="absolute bottom-2.5 right-3 rounded-full bg-[#0A0506]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#F6F3EE]/90 backdrop-blur-sm">
          {formatCohort(graduate.cohort, lang)}
        </span>
      </Link>

      {/* Name + Socials */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <Link href={`/graduates/${graduate.slug}`} className="block">
            <h3 className="font-display truncate text-lg font-bold text-[#F6F3EE] transition group-hover:text-white xl:text-xl">
              {displayName}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 min-h-[2.25rem] text-xs leading-relaxed text-[#A8B0B5]">
            {displayRole}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
          {graduate.instagramUrl && (
            <a
              href={graduate.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#9AA3A8] transition hover:border-[#8A2536] hover:bg-[#5A1823]/55 hover:text-[#F6F3EE]"
            >
              <Instagram className="h-3.5 w-3.5" />
            </a>
          )}
          {graduate.facebookUrl && (
            <a
              href={graduate.facebookUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#9AA3A8] transition hover:border-[#8A2536] hover:bg-[#5A1823]/55 hover:text-[#F6F3EE]"
            >
              <Facebook className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Track Pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {graduate.tracks.map((trackKey, idx) => (
          <span
            key={trackKey}
            className={`rounded-full px-3 py-0.5 text-[11px] font-medium ${
              idx === 0
                ? "bg-[#5A1823] text-[#F6F3EE]"
                : "border border-white/25 text-[#F6F3EE]/90"
            }`}
          >
            {getTrackLabel(trackKey, lang)}
          </span>
        ))}
      </div>

      {/* Mini Portfolio Previews + View Portfolio CTA */}
      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
          <div className="flex items-center gap-1.5">
            {previewItems.length > 0 ? (
              previewItems.map((work) => (
                <Link
                  key={work.id}
                  href={`/graduates/${graduate.slug}`}
                  className="relative h-10 w-10 overflow-hidden rounded-lg border border-white/15 bg-[#190B0E]"
                  title={lang === "ar" ? work.titleAr : work.titleEn}
                >
                  <img
                    src={work.thumbnailUrl}
                    alt={work.titleEn}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  {work.type === "reel" && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                      <Play className="h-3 w-3 fill-[#F6F3EE] text-[#F6F3EE]" />
                    </span>
                  )}
                </Link>
              ))
            ) : (
              <span className="text-[11px] text-[#9AA3A8]">
                {t("Portfolio ready", "بورتفوليو جاهز")}
              </span>
            )}
          </div>

          <Link
            href={`/graduates/${graduate.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#F6F3EE] transition group-hover:text-white"
          >
            <span>{t("View Portfolio", "عرض البورتفوليو")}</span>
            <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
