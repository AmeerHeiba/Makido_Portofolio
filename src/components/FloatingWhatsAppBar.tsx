"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";
import { trackEvent } from "@/lib/tracking";

export function FloatingWhatsAppBar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 340);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  const waUrl = buildWhatsAppLink(
    "مرحباً ماكيدو، بتصفح موقعكم وحابب أستفسر عن خدمات الوكالة / الكورسات."
  );

  return (
    <div
      className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-all duration-300 lg:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("Contact", { source: "mobile_floating_capsule" })}
        className="inline-flex items-center gap-2.5 rounded-full border border-[#9E2A3D]/80 bg-[#14070A]/92 px-5 py-3 text-xs font-semibold text-[#F6F3EE] shadow-[0_14px_34px_-8px_rgba(90,24,35,0.95)] backdrop-blur-xl transition active:scale-95"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#5A1823] text-[#F6F3EE]">
          <MessageCircle className="h-3.5 w-3.5" />
        </span>
        <span>{t("WhatsApp MAKIDO · Start a Project", "تواصل واتساب · ابدأ مشروعك")}</span>
      </a>
    </div>
  );
}
