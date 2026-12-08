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
    <footer className="relative border-t border-white/10 bg-[#0A0506]/90">
      <div className="makido-container py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div dir="ltr" className="inline-block">
              <MakidoLogo variant="light" showTagline size="md" />
            </div>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#9AA3A8]">
              {t(
                "MAKIDO Marketing & Advertising Agency and Creative Academy — showcasing certified talent in Marketing, Graphic Design, and Reel Making.",
                "وكالة ماكيدو للتسويق والإعلان وأكاديمية التدريب الإبداعي — منصة بورتفوليو الخريجين المعتمدين في الماركتنج، الجرافيك، والريل ميكينج."
              )}
            </p>
            <p className="mt-3 text-xs tracking-[0.22em] uppercase text-[#9AA3A8]/80">
              {t(MAKIDO_BRAND.sloganEn, MAKIDO_BRAND.sloganAr)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F3EE]">
              <span className="makido-square-bullet" />
              {t("Explore", "تصفح الموقع")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9AA3A8]">
              <li>
                <Link href="/graduates" className="transition hover:text-[#F6F3EE]">
                  {t("All Graduates & Portfolios", "كل الخريجين والبورتفوليو")}
                </Link>
              </li>
              <li>
                <Link href="/graduates?track=marketing" className="transition hover:text-[#F6F3EE]">
                  {t("Marketing Track", "مسار الماركتنج")}
                </Link>
              </li>
              <li>
                <Link href="/graduates?track=graphic_design" className="transition hover:text-[#F6F3EE]">
                  {t("Graphic Design Track", "مسار الجرافيك")}
                </Link>
              </li>
              <li>
                <Link href="/graduates?track=reel_making" className="transition hover:text-[#F6F3EE]">
                  {t("Reel Making Track", "مسار الريل ميكينج")}
                </Link>
              </li>
              <li>
                <Link href="/#services" className="transition hover:text-[#F6F3EE]">
                  {t("Agency Services", "خدمات الوكالة")}
                </Link>
              </li>
              <li>
                <Link href="/#courses" className="transition hover:text-[#F6F3EE]">
                  {t("Book a Course", "حجز الكورسات")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Official Socials */}
          <div>
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F3EE]">
              <span className="makido-square-bullet" />
              {t("Connect With Makido", "تواصل مع ماكيدو")}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#9AA3A8]">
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

            <div className="mt-5 flex items-center gap-3">
              <a
                href={MAKIDO_BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#F6F3EE] transition hover:border-[#8A2536] hover:bg-[#5A1823]/50"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </a>
              <a
                href={MAKIDO_BRAND.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#F6F3EE] transition hover:border-[#8A2536] hover:bg-[#5A1823]/50"
              >
                <Facebook className="h-3.5 w-3.5" />
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9AA3A8] sm:flex-row">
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
