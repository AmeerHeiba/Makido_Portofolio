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
    { href: "/", en: "Home", ar: "الرئيسية" },
    { href: "/graduates", en: "Graduates", ar: "الخريجين" },
    { href: "/graduates?track=marketing", en: "Marketing", ar: "الماركتنج" },
    { href: "/graduates?track=graphic_design", en: "Graphic Design", ar: "الجرافيك" },
    { href: "/graduates?track=reel_making", en: "Reel Making", ar: "الريل ميكينج" },
    { href: "/#services", en: "Services", ar: "خدماتنا" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/graduates") return pathname.startsWith("/graduates");
    return false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0506]/84 backdrop-blur-xl">
      <div className="makido-container flex items-center justify-between gap-6 py-4">
        <Link href="/" className="shrink-0" dir="ltr" onClick={() => setMobileOpen(false)}>
          <MakidoLogo variant="light" showTagline size="md" />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 xl:gap-9 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors xl:text-[15px] ${
                isActive(item.href)
                  ? "text-[#F6F3EE] underline decoration-[#8A2536] decoration-2 underline-offset-8"
                  : "text-[#B0B7BC] hover:text-[#F6F3EE]"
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
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-[#F6F3EE] transition hover:border-[#F6F3EE] hover:bg-[#5A1823]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A2536] cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-[#9AA3A8]" />
            <span>{lang === "en" ? "عربي" : "EN"}</span>
          </button>

          <Link
            href="/#courses"
            className="rounded-full bg-[#F6F3EE] px-6 py-2.5 text-sm font-semibold text-[#0A0506] transition hover:bg-white hover:shadow-[0_0_25px_rgba(246,243,238,0.28)]"
          >
            {t("Join Academy", "احجز كورسك")}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold text-[#F6F3EE] focus:outline-none"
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
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <Link
                href="/#courses"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#F6F3EE] px-5 py-2.5 text-center text-sm font-semibold text-[#0A0506]"
              >
                {t("Join Academy", "احجز كورسك الآن")}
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
