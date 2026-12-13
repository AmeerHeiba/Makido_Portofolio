"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { AGENCY_SERVICES, MAKIDO_BRAND, MAKIDO_TRACKS, buildWhatsAppLink } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";

export interface IndustryOption {
  slug: string;
  nameEn: string;
  nameAr: string;
}

interface InquiryFormProps {
  kind: "course_booking" | "agency_service" | "hire_graduate";
  defaultTrackOrService?: string;
  defaultBusinessIndustry?: string;
  industries?: IndustryOption[];
  graduateId?: number;
  graduateName?: string;
  graduateWhatsapp?: string;
  onSuccess?: () => void;
}

export function InquiryForm({
  kind,
  defaultTrackOrService,
  defaultBusinessIndustry,
  industries,
  graduateId,
  graduateName,
  graduateWhatsapp,
  onSuccess,
}: InquiryFormProps) {
  const { lang, t } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessIndustry, setBusinessIndustry] = useState(
    defaultBusinessIndustry || (industries?.[0]?.nameEn ?? "")
  );
  const [trackOrService, setTrackOrService] = useState(
    defaultTrackOrService ||
      (kind === "course_booking"
        ? "Marketing"
        : kind === "agency_service"
        ? "Social Media Management"
        : "Hire Graduate")
  );
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const options =
    kind === "course_booking"
      ? MAKIDO_TRACKS.map((tr) => ({
          value: tr.titleEn,
          label: lang === "ar" ? `${tr.titleAr} (${tr.titleEn})` : tr.titleEn,
        }))
      : kind === "agency_service"
      ? [
          ...AGENCY_SERVICES.filter((sv) => !sv.isAcademy).map((sv) => ({
            value: sv.titleEn,
            label: lang === "ar" ? sv.titleAr : sv.titleEn,
          })),
          {
            value: "Full Agency Package",
            label: t("Full Agency Package", "باقة وكالة متكاملة"),
          },
        ]
      : [
          { value: "Freelance Project", label: t("Freelance Project", "مشروع فريلانس") },
          { value: "Monthly Retainer", label: t("Monthly Retainer", "تعاقد شهري") },
          { value: "Full-Time Hiring", label: t("Full-Time Hiring", "توظيف بدوام كامل") },
        ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          fullName,
          phone,
          email,
          trackOrService,
          businessIndustry: kind === "agency_service" ? businessIndustry : "",
          graduateId: graduateId ?? null,
          graduateName: graduateName ?? "",
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request");
      }

      setSubmitted(true);
      onSuccess?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : t("Something went wrong. Please try again.", "حدث خطأ ما، برجاء المحاولة مرة أخرى.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage =
    kind === "course_booking"
      ? `مرحباً ماكيدو، سجلت لحجز كورس (${trackOrService}) من الموقع.\nالاسم: ${fullName}\nالموبايل: ${phone}${notes ? `\nملاحظات: ${notes}` : ""}`
      : kind === "agency_service"
      ? `مرحباً ماكيدو، أريد طلب عرض سعر لخدمة (${trackOrService})${businessIndustry ? ` — نوع البيزنس: ${businessIndustry}` : ""}.\nالاسم: ${fullName}\nالموبايل: ${phone}${notes ? `\nالتفاصيل: ${notes}` : ""}`
      : `مرحباً ماكيدو، أرغب في التواصل/التعاقد مع الخريج (${graduateName}) لـ (${trackOrService}).\nالاسم: ${fullName}\nالموبايل: ${phone}${notes ? `\nالتفاصيل: ${notes}` : ""}`;

  if (submitted) {
    const targetPhone =
      kind === "hire_graduate" && graduateWhatsapp ? graduateWhatsapp : MAKIDO_BRAND.whatsappNumber;

    return (
      <div className="rounded-2xl border border-[#7A2130]/60 bg-[#5A1823]/20 p-6 text-center">
        <CheckCircle2 className="mx-auto h-11 w-11 text-[#F6F3EE]" />
        <h4 className="font-display mt-3 text-lg font-bold text-[#F6F3EE]">
          {t("Request Received!", "تم استلام طلبك بنجاح!")}
        </h4>
        <p className="mt-1.5 text-sm text-[#9AA3A8]">
          {t(
            "Our MAKIDO team has logged your request and will reach out shortly. Want an even faster reply?",
            "فريق ماكيدو استلم بياناتك وهنتواصل معاك قريباً. تحب رد أسرع على واتساب؟"
          )}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildWhatsAppLink(whatsappMessage, targetPhone)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#F6F3EE] px-5 py-2.5 text-sm font-semibold text-[#0A0506] transition hover:bg-white"
          >
            <MessageCircle className="h-4 w-4" />
            {t("Confirm on WhatsApp", "تأكيد سريع على واتساب")}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFullName("");
              setPhone("");
              setEmail("");
              setNotes("");
            }}
            className="rounded-full border border-white/25 px-4 py-2.5 text-xs font-medium text-[#F6F3EE] hover:bg-white/10 cursor-pointer"
          >
            {t("Send Another", "إرسال طلب آخر")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#C2C8CC]">
            {t("Full Name *", "الاسم بالكامل *")}
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={t("e.g. Ahmed Mohamed", "مثال: أحمد محمد")}
            className="makido-input px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#C2C8CC]">
            {t("WhatsApp / Phone *", "رقم الواتساب / الموبايل *")}
          </label>
          <input
            type="tel"
            required
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+20 10..."
            className="makido-input px-4 py-3 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#C2C8CC]">
            {kind === "course_booking"
              ? t("Select Course Track *", "اختر مسار الكورس *")
              : kind === "agency_service"
              ? t("Service Needed *", "الخدمة المطلوبة *")
              : t("Engagement Type *", "نوع التعاقد *")}
          </label>
          <select
            value={trackOrService}
            onChange={(e) => setTrackOrService(e.target.value)}
            className="makido-input px-4 py-3 text-sm"
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-[#0A0506] text-[#F6F3EE]">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {kind === "agency_service" && industries && industries.length > 0 ? (
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#C2C8CC]">
              {t("Business Type *", "نوع البيزنس *")}
            </label>
            <select
              value={businessIndustry}
              onChange={(e) => setBusinessIndustry(e.target.value)}
              className="makido-input px-4 py-3 text-sm"
            >
              {industries.map((ind) => (
                <option key={ind.slug} value={ind.nameEn} className="bg-[#0A0506] text-[#F6F3EE]">
                  {lang === "ar" ? ind.nameAr : ind.nameEn}
                </option>
              ))}
              <option value="Other Business" className="bg-[#0A0506] text-[#F6F3EE]">
                {t("Other Sector", "مجال آخر")}
              </option>
            </select>
          </div>
        ) : (
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#C2C8CC]">
              {t("Email (Optional)", "البريد الإلكتروني (اختياري)")}
            </label>
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@brand.com"
              className="makido-input px-4 py-3 text-sm"
            />
          </div>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-[#C2C8CC]">
          {t("Notes / Project Details", "تفاصيل إضافية أو ملاحظات")}
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            kind === "course_booking"
              ? t("Tell us your current level or preferred schedule...", "اكتب مستواك الحالي أو المواعيد المناسبة لك...")
              : t("Tell us briefly about your brand or project...", "احكيلنا باختصار عن البراند أو المشروع...")
          }
          className="makido-input px-4 py-3 text-sm"
        />
      </div>

      {error && (
        <p className="rounded-xl border border-red-500/40 bg-red-950/40 px-3.5 py-2 text-xs text-red-200">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3 text-sm font-semibold text-[#0A0506] transition hover:bg-white disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span>
            {kind === "course_booking"
              ? t("Reserve My Seat", "احجز مكانك الآن")
              : kind === "agency_service"
              ? t("Request Agency Quote", "اطلب عرض سعر")
              : t("Send Hiring Inquiry", "إرسال طلب التعاقد")}
          </span>
        </button>

        <a
          href={buildWhatsAppLink(
            whatsappMessage,
            kind === "hire_graduate" && graduateWhatsapp
              ? graduateWhatsapp
              : MAKIDO_BRAND.whatsappNumber
          )}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-[#F6F3EE] transition hover:border-[#7A2130] hover:bg-[#5A1823]/40"
        >
          <MessageCircle className="h-4 w-4" />
          {t("WhatsApp", "واتساب مباشر")}
        </a>
      </div>
    </form>
  );
}
