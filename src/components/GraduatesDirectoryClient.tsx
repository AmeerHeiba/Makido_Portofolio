"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { GraduateDTO } from "@/lib/data";
import { MAKIDO_TRACKS, type TrackKey } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";
import { GraduateCard } from "./GraduateCard";

interface GraduatesDirectoryClientProps {
  graduates: GraduateDTO[];
  initialTrack?: string;
}

export function GraduatesDirectoryClient({
  graduates,
  initialTrack,
}: GraduatesDirectoryClientProps) {
  const { lang, t } = useLanguage();
  const validInitial =
    initialTrack === "marketing" ||
    initialTrack === "graphic_design" ||
    initialTrack === "reel_making"
      ? initialTrack
      : "all";

  const [selectedTrack, setSelectedTrack] = useState<"all" | TrackKey>(validInitial);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return graduates.filter((g) => {
      if (selectedTrack !== "all" && !g.tracks.includes(selectedTrack)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        g.nameEn,
        g.nameAr,
        g.roleEn,
        g.roleAr,
        g.bioEn,
        g.bioAr,
        g.cohort,
        ...g.portfolio.map((p) => `${p.titleEn} ${p.titleAr}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [graduates, selectedTrack, query]);

  return (
    <div className="makido-container py-12 lg:py-16">
      {/* Header + Search Row */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
            <span className="makido-square-bullet" />
            {t("MAKIDO TALENT DIRECTORY", "دليل مواهب وخريجي ماكيدو")}
          </p>
          <h1 className="font-display mt-2.5 text-3xl font-bold tracking-tight text-[#F6F3EE] sm:text-5xl">
            {t("OUR GRADUATES & PORTFOLIOS", "خريجونا ومعرض أعمالهم")}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-[#A8B0B5] sm:text-base">
            {t(
              "Filter certified MAKIDO graduates by course track, explore their campaigns, graphic designs & reels, or hire talent directly.",
              "فلتر خريجي ماكيدو المعتمدين حسب التراك، شاهد أعمالهم في الماركتنج والجرافيك والريلز، وتواصل معهم مباشرة."
            )}
          </p>
        </div>

        {/* Search Box */}
        <div className="relative w-full lg:w-96">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#A8B0B5]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Search by name, skill, or project...", "ابحث بالاسم أو المهارة أو المشروع...")}
            className="makido-input rounded-full! py-3 pl-11 pr-10 text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#9AA3A8] hover:text-[#F6F3EE]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Pills Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedTrack("all")}
            className={`rounded-full px-5 py-2 text-xs font-semibold cursor-pointer sm:text-sm ${
              selectedTrack === "all" ? "makido-pill-active" : "makido-pill"
            }`}
          >
            {t("All Graduates", "كل الخريجين")} ({graduates.length})
          </button>

          {MAKIDO_TRACKS.map((tr) => {
            const countInTrack = graduates.filter((g) => g.tracks.includes(tr.key)).length;
            const active = selectedTrack === tr.key;
            return (
              <button
                key={tr.key}
                type="button"
                onClick={() => setSelectedTrack(tr.key)}
                className={`rounded-full px-5 py-2 text-xs font-semibold cursor-pointer sm:text-sm ${
                  active ? "makido-pill-active" : "makido-pill"
                }`}
              >
                {lang === "ar" ? tr.titleAr : tr.titleEn} ({countInTrack})
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 text-xs text-[#A8B0B5] sm:text-sm">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>
            {t(`Showing ${filtered.length} graduates`, `يتم عرض ${filtered.length} خريج`)}
          </span>
        </div>
      </div>

      {/* Responsive Wide Grid (3 cols on lg, crisp cards on 1480px container) */}
      {filtered.length > 0 ? (
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((grad) => (
            <GraduateCard key={grad.id} graduate={grad} />
          ))}
        </div>
      ) : (
        <div className="makido-card mt-10 rounded-3xl p-12 text-center">
          <p className="font-display text-lg font-semibold text-[#F6F3EE]">
            {t("No matching graduates found", "لا يوجد خريجين مطابقين للبحث")}
          </p>
          <p className="mt-1.5 text-sm text-[#A8B0B5]">
            {t("Try clearing your search or switching tracks.", "جرّب مسح كلمة البحث أو اختيار تراك آخر.")}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTrack("all");
              setQuery("");
            }}
            className="mt-5 rounded-full bg-[#F6F3EE] px-5 py-2 text-xs font-semibold text-[#0A0506] cursor-pointer"
          >
            {t("Reset Filters", "إعادة ضبط الفلاتر")}
          </button>
        </div>
      )}
    </div>
  );
}
