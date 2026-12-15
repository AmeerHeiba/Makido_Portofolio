"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Facebook, Mail, Phone, ShieldCheck } from "lucide-react";
import { MakidoLogo } from "./MakidoLogo";
import { MAKIDO_BRAND } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0A0506]/95">
      {/* Subtle Ambient Burgundy Glow Behind Giant Wordmark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(90,24,35,0.48),transparent_72%)]"
      />

      <div className="makido-container relative pt-16 pb-20 lg:pb-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div dir="ltr" className="inline-block">
              <MakidoLogo variant="light" showTagline size="md" />
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9AA3A8]">
              {t(
                "MAKIDO Marketing & Advertising Agency and Creative Academy — scaling Egyptian brands with high-impact reels, ads, and certified talent.",
                "وكالة ماكيدو للتسويق والإعلان وأكاديمية التدريب الإبداعي — نكبر براندك بريلز وإعلانات مدروسة ومواهب معتمدة."
              )}
            </p>
            <p className="mt-3 text-[11px] tracking-[0.22em] uppercase text-[#9AA3A8]/75">
              {t(MAKIDO_BRAND.sloganEn, MAKIDO_BRAND.sloganAr)}
            </p>
          </div>

          {/* Agency & Work */}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F3EE]">
              <span className="makido-square-bullet" />
              {t("Agency", "الوكالة")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9AA3A8]">
              <li>
                <Link href="/#services" className="transition hover:text-[#F6F3EE]">
                  {t("Services", "خدماتنا")}
                </Link>
              </li>
              <li>
                <Link href="/#industries" className="transition hover:text-[#F6F3EE]">
                  {t("Work by Industry", "أعمالنا حسب المجال")}
                </Link>
              </li>
              <li>
                <Link href="/feedback" className="transition hover:text-[#F6F3EE]">
                  {t("Client Feedback", "آراء العملاء")}
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-[#F6F3EE]">
                  {t("Start a Project", "اطلب عرض سعر")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Academy & Graduates */}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F3EE]">
              <span className="makido-square-bullet" />
              {t("Academy", "الأكاديمية")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9AA3A8]">
              <li>
                <Link href="/academy" className="transition hover:text-[#F6F3EE]">
                  {t("Courses & Tracks", "الكورسات والمسارات")}
                </Link>
              </li>
              <li>
                <Link href="/graduates" className="transition hover:text-[#F6F3EE]">
                  {t("Graduates Portfolio", "بورتفوليو الخريجين")}
                </Link>
              </li>
              <li>
                <Link href="/academy/feedback" className="transition hover:text-[#F6F3EE]">
                  {t("Graduates Reviews", "آراء الخريجين")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F3EE]">
              <span className="makido-square-bullet" />
              {t("Connect", "تواصل معنا")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9AA3A8]">
              <li>
                <a
                  href={MAKIDO_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition hover:text-[#F6F3EE]"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 text-[#9AA3A8]" />
                  <span>{MAKIDO_BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${MAKIDO_BRAND.email}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-[#F6F3EE]"
                  dir="ltr"
                >
                  <Mail className="h-4 w-4 text-[#9AA3A8]" />
                  <span>{MAKIDO_BRAND.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={MAKIDO_BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#F6F3EE] transition hover:border-[#9E2A3D] hover:bg-[#5A1823]/45"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </a>
              <a
                href={MAKIDO_BRAND.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#F6F3EE] transition hover:border-[#9E2A3D] hover:bg-[#5A1823]/45"
              >
                <Facebook className="h-3.5 w-3.5" />
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Giant Edge-to-Edge MAKIDO Wordmark (Clean Kinetic Signature) */}
        <div className="mt-14 select-none overflow-hidden text-center" dir="ltr" aria-hidden>
          <div className="makido-giant-wordmark font-display font-bold tracking-[0.12em] text-transparent bg-clip-text bg-gradient-to-b from-[#F6F3EE]/18 via-[#F6F3EE]/08 to-transparent">
            MAKIDO
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9AA3A8] sm:flex-row">
          <p>
            © {new Date().getFullYear()} MAKIDO —{" "}
            {t(
              "Marketing And Advertising Agency. All rights reserved.",
              "وكالة ماكيدو للتسويق والإعلان. جميع الحقوق محفوظة."
            )}
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-[#9AA3A8]/80 transition hover:text-[#F6F3EE]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {t("Admin Portal", "لوحة الإدارة")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
