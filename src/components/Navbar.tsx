"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";
import { MakidoLogo } from "./MakidoLogo";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/#services", en: "Services", ar: "خدماتنا" },
    { href: "/#industries", en: "Our Work", ar: "أعمالنا" },
    { href: "/academy", en: "Academy", ar: "الأكاديمية" },
    { href: "/graduates", en: "Graduates", ar: "الخريجين" },
    { href: "/feedback", en: "Feedback", ar: "آراء العملاء" },
  ];

  const isActive = (href: string) => {
    if (href === "/academy") return pathname === "/academy" || pathname.startsWith("/academy/");
    if (href === "/graduates") return pathname.startsWith("/graduates");
    if (href === "/feedback") return pathname === "/feedback";
    if (href === "/#industries") return pathname.startsWith("/work/");
    return false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0506]/86 backdrop-blur-xl">
      <div className="makido-container flex items-center justify-between gap-3 py-3.5 sm:gap-6">
        <Link href="/" className="shrink-0" dir="ltr" onClick={() => setMobileOpen(false)}>
          <span className="sm:hidden">
            <MakidoLogo variant="light" size="sm" />
          </span>
          <span className="hidden sm:inline-block">
            <MakidoLogo variant="light" showTagline size="md" />
          </span>
        </Link>

        {/* Clean 5-Link Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-[#F6F3EE] underline decoration-[#9E2A3D] decoration-2 underline-offset-8"
                  : "text-[#A8B0B5] hover:text-[#F6F3EE]"
              }`}
            >
              {t(item.en, item.ar)}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-xs font-semibold text-[#F6F3EE] transition hover:border-[#F6F3EE]/60 hover:bg-[#5A1823]/40 focus:outline-none cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-[#9AA3A8]" />
            <span>{lang === "en" ? "عربي" : "EN"}</span>
          </button>

          <Link
            href="/#contact"
            className="rounded-full bg-[#F6F3EE] px-5 py-2 text-sm font-semibold text-[#0A0506] transition hover:bg-white hover:shadow-[0_0_24px_rgba(246,243,238,0.25)]"
          >
            {t("Start a Project", "ابدأ مشروعك")}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-[#F6F3EE] focus:outline-none"
          >
            <Globe className="h-3.5 w-3.5 text-[#9AA3A8]" />
            {lang === "en" ? "عربي" : "EN"}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F6F3EE]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0506]/98 px-5 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F6F3EE]/90 transition hover:bg-[#5A1823]/40"
              >
                {t(item.en, item.ar)}
              </Link>
            ))}
            <Link
              href="/academy/feedback"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#A8B0B5] transition hover:bg-[#5A1823]/40 hover:text-[#F6F3EE]"
            >
              {t("Graduates Reviews", "آراء الخريجين عن الكورسات")}
            </Link>
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#F6F3EE] px-5 py-2.5 text-center text-sm font-semibold text-[#0A0506]"
              >
                {t("Start a Project", "ابدأ مشروعك")}
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-white/20 px-5 py-2 text-center text-xs font-medium text-[#9AA3A8]"
              >
                {t("Admin Dashboard", "لوحة التحكم")}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
