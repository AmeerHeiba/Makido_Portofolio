"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Cloud,
  Database,
  ExternalLink,
  FolderKanban,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  Star,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import type { GraduateDTO } from "@/lib/data";
import type { InquiryRow } from "@/db/schema";
import { MAKIDO_TRACKS, type TrackKey, buildWhatsAppLink } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";

interface AdminDashboardClientProps {
  authenticated: boolean;
  initialGraduates: GraduateDTO[];
  initialInquiries: InquiryRow[];
  cloudinaryReady: boolean;
  tursoRemote: boolean;
}

export function AdminDashboardClient({
  authenticated: initialAuth,
  initialGraduates,
  initialInquiries,
  cloudinaryReady,
  tursoRemote,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const [authenticated, setAuthenticated] = useState(initialAuth);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<"graduates" | "works" | "inquiries">("graduates");
  const [graduates, setGraduates] = useState<GraduateDTO[]>(initialGraduates);
  const [inquiries, setInquiries] = useState<InquiryRow[]>(initialInquiries);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Add Graduate Form State
  const [gradNameEn, setGradNameEn] = useState("");
  const [gradNameAr, setGradNameAr] = useState("");
  const [gradRoleEn, setGradRoleEn] = useState("");
  const [gradRoleAr, setGradRoleAr] = useState("");
  const [gradBioEn, setGradBioEn] = useState("");
  const [gradBioAr, setGradBioAr] = useState("");
  const [gradCohort, setGradCohort] = useState("Cohort 05 · 2026");
  const [gradAvatarUrl, setGradAvatarUrl] = useState("");
  const [gradTracks, setGradTracks] = useState<TrackKey[]>(["marketing"]);
  const [gradIg, setGradIg] = useState("");
  const [gradFb, setGradFb] = useState("");
  const [gradBehance, setGradBehance] = useState("");
  const [gradWhatsapp, setGradWhatsapp] = useState("");
  const [gradFeatured, setGradFeatured] = useState(false);
  const [savingGrad, setSavingGrad] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Add Portfolio Work State
  const [selectedGradId, setSelectedGradId] = useState<number>(
    initialGraduates[0]?.id ?? 0
  );
  const [workType, setWorkType] = useState<"campaign" | "reel" | "design">("reel");
  const [workTitleEn, setWorkTitleEn] = useState("");
  const [workTitleAr, setWorkTitleAr] = useState("");
  const [workDescEn, setWorkDescEn] = useState("");
  const [workDescAr, setWorkDescAr] = useState("");
  const [workMediaUrl, setWorkMediaUrl] = useState("");
  const [workThumbUrl, setWorkThumbUrl] = useState("");
  const [workViews, setWorkViews] = useState("");
  const [metric1Label, setMetric1Label] = useState("ROAS");
  const [metric1Value, setMetric1Value] = useState("");
  const [metric2Label, setMetric2Label] = useState("Reach");
  const [metric2Value, setMetric2Value] = useState("");
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [savingWork, setSavingWork] = useState(false);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const refreshData = async () => {
    const [gRes, iRes] = await Promise.all([
      fetch("/api/graduates"),
      fetch("/api/inquiries"),
    ]);
    if (gRes.ok) {
      const gData = await gRes.json();
      setGraduates(gData.graduates || []);
      if (!selectedGradId && gData.graduates?.[0]?.id) {
        setSelectedGradId(gData.graduates[0].id);
      }
    }
    if (iRes.ok) {
      const iData = await iRes.json();
      setInquiries(iData.inquiries || []);
    }
    router.refresh();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Invalid password");
      }
      setAuthenticated(true);
      setPassword("");
      await refreshData();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Login failed"
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    router.refresh();
  };

  const uploadFile = async (
    file: File,
    onDone: (res: { url: string; thumbnailUrl: string; provider: string }) => void,
    setBusy: (b: boolean) => void
  ) => {
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onDone(data);
      showToast(
        data.provider === "cloudinary"
          ? t("Uploaded to Cloudinary!", "تم الرفع على Cloudinary بنجاح!")
          : t("Uploaded to local storage!", "تم رفع الملف بنجاح!")
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  const toggleTrack = (key: TrackKey) => {
    setGradTracks((prev) =>
      prev.includes(key)
        ? prev.length > 1
          ? prev.filter((k) => k !== key)
          : prev
        : [...prev, key]
    );
  };

  const handleCreateGraduate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingGrad(true);
    try {
      const res = await fetch("/api/graduates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nameEn: gradNameEn,
          nameAr: gradNameAr || gradNameEn,
          roleEn: gradRoleEn || "Creative Specialist",
          roleAr: gradRoleAr || "متخصص إبداعي",
          bioEn: gradBioEn || "MAKIDO Certified Graduate.",
          bioAr: gradBioAr || "خريج معتمد من أكاديمية ماكيدو.",
          avatarUrl: gradAvatarUrl,
          tracks: gradTracks,
          cohort: gradCohort,
          instagramUrl: gradIg,
          facebookUrl: gradFb,
          behanceUrl: gradBehance,
          whatsapp: gradWhatsapp,
          isCertified: true,
          isFeatured: gradFeatured,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create graduate");

      setGradNameEn("");
      setGradNameAr("");
      setGradRoleEn("");
      setGradRoleAr("");
      setGradBioEn("");
      setGradBioAr("");
      setGradAvatarUrl("");
      setGradIg("");
      setGradFb("");
      setGradBehance("");
      setGradWhatsapp("");
      setGradFeatured(false);
      await refreshData();
      showToast(t("Graduate added successfully!", "تمت إضافة الخريج بنجاح!"));
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error adding graduate");
    } finally {
      setSavingGrad(false);
    }
  };

  const handleToggleFeatured = async (grad: GraduateDTO) => {
    await fetch(`/api/graduates/${grad.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFeatured: !grad.isFeatured }),
    });
    await refreshData();
  };

  const handleDeleteGraduate = async (gradId: number) => {
    if (!window.confirm(t("Delete this graduate and all their works?", "هل تريد حذف هذا الخريج وجميع أعماله؟"))) {
      return;
    }
    await fetch(`/api/graduates/${gradId}`, { method: "DELETE" });
    await refreshData();
    showToast(t("Graduate removed.", "تم حذف الخريج."));
  };

  const handleAddWork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGradId) return;
    setSavingWork(true);
    try {
      const metrics = [];
      if (metric1Label && metric1Value) {
        metrics.push({ label: metric1Label, value: metric1Value });
      }
      if (metric2Label && metric2Value) {
        metrics.push({ label: metric2Label, value: metric2Value });
      }

      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          graduateId: selectedGradId,
          type: workType,
          titleEn: workTitleEn,
          titleAr: workTitleAr || workTitleEn,
          descriptionEn: workDescEn,
          descriptionAr: workDescAr || workDescEn,
          mediaUrl: workMediaUrl || workThumbUrl,
          thumbnailUrl: workThumbUrl || workMediaUrl,
          viewsLabel: workViews,
          metrics,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add work");

      setWorkTitleEn("");
      setWorkTitleAr("");
      setWorkDescEn("");
      setWorkDescAr("");
      setWorkMediaUrl("");
      setWorkThumbUrl("");
      setWorkViews("");
      setMetric1Value("");
      setMetric2Value("");
      await refreshData();
      showToast(t("Portfolio work published!", "تم إضافة العمل بنجاح!"));
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error adding work");
    } finally {
      setSavingWork(false);
    }
  };

  const handleDeleteWork = async (workId: number) => {
    await fetch(`/api/portfolio/${workId}`, { method: "DELETE" });
    await refreshData();
    showToast(t("Work deleted.", "تم حذف العمل."));
  };

  const handleUpdateInquiryStatus = async (id: number, status: string) => {
    await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await refreshData();
  };

  const handleDeleteInquiry = async (id: number) => {
    await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    await refreshData();
  };

  // ==================== LOGIN SCREEN ====================
  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-16">
        <div className="makido-card w-full rounded-3xl p-7 sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5A1823] text-[#F6F3EE]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display mt-5 text-2xl font-bold text-[#F6F3EE]">
            {t("MAKIDO Admin Portal", "لوحة تحكم إدارة ماكيدو")}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#9AA3A8]">
            {t(
              "Sign in to manage graduates, upload Cloudinary media/reels, link IG & FB portfolios, and review course bookings.",
              "سجّل الدخول لإدارة الخريجين، رفع الصور والفيديوهات على Cloudinary، ربط أعمال IG و FB، ومتابعة حجوزات الكورسات."
            )}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#9AA3A8]">
                {t("Admin Password", "كلمة مرور الإدارة")}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-white/15 bg-[#0A0506]/85 px-4 py-3 text-sm text-[#F6F3EE] focus:border-[#7A2130] focus:outline-none"
              />
            </div>

            {authError && (
              <p className="rounded-xl border border-red-500/40 bg-red-950/40 px-3.5 py-2 text-xs text-red-200">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-6 py-3 text-sm font-semibold text-[#0A0506] transition hover:bg-white disabled:opacity-60 cursor-pointer"
            >
              {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{t("Sign In", "دخول لوحة التحكم")}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==================== AUTHENTICATED DASHBOARD ====================
  const totalWorks = graduates.reduce((sum, g) => sum + g.portfolio.length, 0);
  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;
  const activeGraduate = graduates.find((g) => g.id === selectedGradId) || graduates[0];

  return (
    <div className="makido-container py-10">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
            <span className="makido-square-bullet" />
            {t("MAKIDO MANAGEMENT CONSOLE", "لوحة إدارة أكاديمية ووكالة ماكيدو")}
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#F6F3EE]">
            {t("Admin Dashboard", "لوحة التحكم")}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Infra Status Pills */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-[#F6F3EE]">
            <Database className="h-3.5 w-3.5 text-[#9AA3A8]" />
            {tursoRemote ? "Turso Cloud Connected" : "Local SQLite (Turso Ready)"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-[#F6F3EE]">
            <Cloud className="h-3.5 w-3.5 text-[#9AA3A8]" />
            {cloudinaryReady ? "Cloudinary Active" : "Local Upload (Cloudinary Ready)"}
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold text-[#F6F3EE] hover:bg-[#5A1823]/50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            {t("Logout", "خروج")}
          </button>
        </div>
      </div>

      {feedback && (
        <div className="mt-4 rounded-2xl border border-[#7A2130] bg-[#5A1823]/40 px-4 py-3 text-sm font-medium text-[#F6F3EE]">
          {feedback}
        </div>
      )}

      {/* KPI Strip */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="makido-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#9AA3A8]">
            <span>{t("Total Graduates", "إجمالي الخريجين")}</span>
            <Users className="h-4 w-4" />
          </div>
          <div className="font-display mt-2 text-3xl font-bold text-[#F6F3EE]">
            {graduates.length}
          </div>
        </div>

        <div className="makido-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#9AA3A8]">
            <span>{t("Portfolio Works & Reels", "الأعمال والريلز")}</span>
            <FolderKanban className="h-4 w-4" />
          </div>
          <div className="font-display mt-2 text-3xl font-bold text-[#F6F3EE]">
            {totalWorks}
          </div>
        </div>

        <div className="makido-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#9AA3A8]">
            <span>{t("New Leads & Course Bookings", "طلبات وحجوزات جديدة")}</span>
            <Inbox className="h-4 w-4" />
          </div>
          <div className="font-display mt-2 text-3xl font-bold text-[#F6F3EE]">
            {newInquiriesCount}{" "}
            <span className="text-sm font-normal text-[#9AA3A8]">/ {inquiries.length}</span>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="mt-8 flex flex-wrap gap-2.5 border-b border-white/10 pb-5">
        <button
          type="button"
          onClick={() => setTab("graduates")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold cursor-pointer ${
            tab === "graduates" ? "makido-pill-active" : "makido-pill"
          }`}
        >
          <Users className="h-3.5 w-3.5" />
          {t("Graduates", "إدارة الخريجين")} ({graduates.length})
        </button>

        <button
          type="button"
          onClick={() => setTab("works")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold cursor-pointer ${
            tab === "works" ? "makido-pill-active" : "makido-pill"
          }`}
        >
          <FolderKanban className="h-3.5 w-3.5" />
          {t("Portfolio Works & Reels", "الأعمال والريلز")} ({totalWorks})
        </button>

        <button
          type="button"
          onClick={() => setTab("inquiries")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold cursor-pointer ${
            tab === "inquiries" ? "makido-pill-active" : "makido-pill"
          }`}
        >
          <Inbox className="h-3.5 w-3.5" />
          {t("Bookings & Leads", "حجوزات الكورسات والطلبات")} ({inquiries.length})
        </button>
      </div>

      {/* ==================== TAB 1: GRADUATES ==================== */}
      {tab === "graduates" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Add Graduate Form */}
          <form
            onSubmit={handleCreateGraduate}
            className="makido-card space-y-4 rounded-3xl p-6 lg:col-span-5"
          >
            <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#F6F3EE]">
              <Plus className="h-4 w-4 text-[#9AA3A8]" />
              {t("Add New Graduate", "إضافة خريج جديد")}
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                value={gradNameEn}
                onChange={(e) => setGradNameEn(e.target.value)}
                placeholder="Name (English) *"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3.5 py-2.5 text-sm text-[#F6F3EE]"
              />
              <input
                value={gradNameAr}
                onChange={(e) => setGradNameAr(e.target.value)}
                placeholder="الاسم بالعربي"
                dir="rtl"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3.5 py-2.5 text-sm text-[#F6F3EE]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={gradRoleEn}
                onChange={(e) => setGradRoleEn(e.target.value)}
                placeholder="Title (EN) e.g. Reel Maker"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3.5 py-2.5 text-sm text-[#F6F3EE]"
              />
              <input
                value={gradRoleAr}
                onChange={(e) => setGradRoleAr(e.target.value)}
                placeholder="المسمى بالعربي"
                dir="rtl"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3.5 py-2.5 text-sm text-[#F6F3EE]"
              />
            </div>

            {/* Portrait Upload (Cloudinary) */}
            <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0A0506]/50 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#9AA3A8]">
                  {t("Graduate Portrait *", "صورة الخريج *")}
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#5A1823] px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] hover:bg-[#7A2130]">
                  {uploadingAvatar ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Upload className="h-3 w-3" />
                  )}
                  <span>{t("Upload Photo", "رفع صورة")}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        uploadFile(f, (r) => setGradAvatarUrl(r.url), setUploadingAvatar);
                      }
                    }}
                  />
                </label>
              </div>
              <input
                required
                value={gradAvatarUrl}
                onChange={(e) => setGradAvatarUrl(e.target.value)}
                placeholder="https://res.cloudinary.com/... or upload above"
                dir="ltr"
                className="w-full rounded-xl border border-white/15 bg-[#0A0506] px-3 py-2 text-xs text-[#F6F3EE]"
              />
            </div>

            {/* Tracks Multi-Select */}
            <div>
              <span className="mb-2 block text-xs font-medium text-[#9AA3A8]">
                {t("Completed Tracks", "الكورسات / التراكات")}
              </span>
              <div className="flex flex-wrap gap-2">
                {MAKIDO_TRACKS.map((tr) => {
                  const active = gradTracks.includes(tr.key);
                  return (
                    <button
                      key={tr.key}
                      type="button"
                      onClick={() => toggleTrack(tr.key)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        active ? "makido-pill-active" : "makido-pill"
                      }`}
                    >
                      {lang === "ar" ? tr.titleAr : tr.titleEn}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <textarea
                rows={2}
                value={gradBioEn}
                onChange={(e) => setGradBioEn(e.target.value)}
                placeholder="Short bio (English)"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
              <textarea
                rows={2}
                value={gradBioAr}
                onChange={(e) => setGradBioAr(e.target.value)}
                placeholder="نبذة مختصرة بالعربي"
                dir="rtl"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={gradIg}
                onChange={(e) => setGradIg(e.target.value)}
                placeholder="Instagram URL"
                dir="ltr"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
              <input
                value={gradFb}
                onChange={(e) => setGradFb(e.target.value)}
                placeholder="Facebook URL"
                dir="ltr"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={gradWhatsapp}
                onChange={(e) => setGradWhatsapp(e.target.value)}
                placeholder="WhatsApp (e.g. 2010...)"
                dir="ltr"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
              <input
                value={gradCohort}
                onChange={(e) => setGradCohort(e.target.value)}
                placeholder="Cohort (e.g. Cohort 05 · 2026)"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#F6F3EE]">
              <input
                type="checkbox"
                checked={gradFeatured}
                onChange={(e) => setGradFeatured(e.target.checked)}
                className="accent-[#5A1823]"
              />
              {t("Feature on Homepage", "إظهار في أبرز الخريجين بالصفحة الرئيسية")}
            </label>

            <button
              type="submit"
              disabled={savingGrad}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-5 py-3 text-sm font-semibold text-[#0A0506] hover:bg-white disabled:opacity-60 cursor-pointer"
            >
              {savingGrad && <Loader2 className="h-4 w-4 animate-spin" />}
              {t("Save Graduate", "حفظ الخريج")}
            </button>
          </form>

          {/* Existing Graduates List */}
          <div className="space-y-3 lg:col-span-7">
            {graduates.map((g) => (
              <div
                key={g.id}
                className="makido-card flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={g.avatarUrl}
                    alt={g.nameEn}
                    className="h-14 w-14 rounded-xl object-cover object-top"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-bold text-[#F6F3EE]">
                        {g.nameEn} <span className="text-xs font-normal text-[#9AA3A8]">· {g.nameAr}</span>
                      </h3>
                    </div>
                    <p className="text-xs text-[#9AA3A8]">
                      {g.cohort} · {g.portfolio.length} {t("works", "أعمال")}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(g)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                      g.isFeatured
                        ? "bg-[#5A1823] text-[#F6F3EE]"
                        : "border border-white/15 text-[#9AA3A8]"
                    }`}
                  >
                    <Star className="h-3 w-3" />
                    {t("Featured", "مميز")}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGradId(g.id);
                      setTab("works");
                    }}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-medium text-[#F6F3EE] hover:bg-white/10 cursor-pointer"
                  >
                    {t("+ Add Work", "+ إضافة عمل")}
                  </button>

                  <Link
                    href={`/graduates/${g.slug}`}
                    target="_blank"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#9AA3A8] hover:text-[#F6F3EE]"
                    title="Open live profile"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDeleteGraduate(g.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-500/30 text-red-300 hover:bg-red-950/60 cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: PORTFOLIO WORKS & REELS ==================== */}
      {tab === "works" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddWork}
            className="makido-card space-y-4 rounded-3xl p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-[#F6F3EE]">
              {t("Add Portfolio Work / Reel", "إضافة عمل أو ريل لبورتفوليو خريج")}
            </h2>

            <div>
              <label className="mb-1.5 block text-xs text-[#9AA3A8]">
                {t("Select Graduate", "اختر الخريج")}
              </label>
              <select
                value={selectedGradId}
                onChange={(e) => setSelectedGradId(Number(e.target.value))}
                className="w-full rounded-xl border border-white/15 bg-[#0A0506] px-3.5 py-2.5 text-sm text-[#F6F3EE]"
              >
                {graduates.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.nameEn} ({g.nameAr})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              {(
                [
                  { key: "campaign", label: t("Marketing Campaign", "حملة Marketing") },
                  { key: "reel", label: t("9:16 Reel", "ريل 9:16") },
                  { key: "design", label: t("Graphic Design", "تصميم Graphic") },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setWorkType(item.key)}
                  className={`flex-1 rounded-full py-2 text-xs font-semibold cursor-pointer ${
                    workType === item.key ? "makido-pill-active" : "makido-pill"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                value={workTitleEn}
                onChange={(e) => setWorkTitleEn(e.target.value)}
                placeholder="Project Title (EN) *"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2.5 text-sm text-[#F6F3EE]"
              />
              <input
                value={workTitleAr}
                onChange={(e) => setWorkTitleAr(e.target.value)}
                placeholder="عنوان المشروع بالعربي"
                dir="rtl"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2.5 text-sm text-[#F6F3EE]"
              />
            </div>

            {/* Media URL or Cloudinary Image/Video Upload */}
            <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0A0506]/50 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#9AA3A8]">
                  {t("Media (Cloudinary Video/Image or IG/FB Reel Link)", "ملف الفيديو/الصورة أو لينك ريل IG / FB")}
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#5A1823] px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] hover:bg-[#7A2130]">
                  {uploadingMedia ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Upload className="h-3 w-3" />
                  )}
                  <span>{t("Upload", "رفع ملف")}</span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        uploadFile(
                          f,
                          (r) => {
                            setWorkMediaUrl(r.url);
                            if (!workThumbUrl) setWorkThumbUrl(r.thumbnailUrl);
                          },
                          setUploadingMedia
                        );
                      }
                    }}
                  />
                </label>
              </div>
              <input
                value={workMediaUrl}
                onChange={(e) => setWorkMediaUrl(e.target.value)}
                placeholder="https://www.instagram.com/reel/... OR Cloudinary URL"
                dir="ltr"
                className="w-full rounded-xl border border-white/15 bg-[#0A0506] px-3 py-2 text-xs text-[#F6F3EE]"
              />
            </div>

            {/* Cover Thumbnail Upload */}
            <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0A0506]/50 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#9AA3A8]">
                  {t("Cover Thumbnail Image *", "صورة الغلاف للمعاينة *")}
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] hover:bg-white/10">
                  {uploadingThumb ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Upload className="h-3 w-3" />
                  )}
                  <span>{t("Upload Cover", "رفع غلاف")}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        uploadFile(f, (r) => setWorkThumbUrl(r.url), setUploadingThumb);
                      }
                    }}
                  />
                </label>
              </div>
              <input
                required
                value={workThumbUrl}
                onChange={(e) => setWorkThumbUrl(e.target.value)}
                placeholder="Thumbnail image URL (auto-filled for Cloudinary uploads)"
                dir="ltr"
                className="w-full rounded-xl border border-white/15 bg-[#0A0506] px-3 py-2 text-xs text-[#F6F3EE]"
              />
            </div>

            {workType === "reel" && (
              <input
                value={workViews}
                onChange={(e) => setWorkViews(e.target.value)}
                placeholder="Views Badge (e.g. 82K views)"
                className="w-full rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
            )}

            {workType === "campaign" && (
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={metric1Label}
                  onChange={(e) => setMetric1Label(e.target.value)}
                  placeholder="Metric 1 (ROAS)"
                  className="rounded-xl border border-white/15 bg-[#0A0506] px-3 py-2 text-xs text-[#F6F3EE]"
                />
                <input
                  value={metric1Value}
                  onChange={(e) => setMetric1Value(e.target.value)}
                  placeholder="Value (+3.8x)"
                  className="rounded-xl border border-white/15 bg-[#0A0506] px-3 py-2 text-xs text-[#F6F3EE]"
                />
                <input
                  value={metric2Label}
                  onChange={(e) => setMetric2Label(e.target.value)}
                  placeholder="Metric 2 (Reach)"
                  className="rounded-xl border border-white/15 bg-[#0A0506] px-3 py-2 text-xs text-[#F6F3EE]"
                />
                <input
                  value={metric2Value}
                  onChange={(e) => setMetric2Value(e.target.value)}
                  placeholder="Value (120K)"
                  className="rounded-xl border border-white/15 bg-[#0A0506] px-3 py-2 text-xs text-[#F6F3EE]"
                />
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <textarea
                rows={2}
                value={workDescEn}
                onChange={(e) => setWorkDescEn(e.target.value)}
                placeholder="Description (EN)"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
              <textarea
                rows={2}
                value={workDescAr}
                onChange={(e) => setWorkDescAr(e.target.value)}
                placeholder="وصف العمل بالعربي"
                dir="rtl"
                className="rounded-xl border border-white/15 bg-[#0A0506]/80 px-3 py-2 text-xs text-[#F6F3EE]"
              />
            </div>

            <button
              type="submit"
              disabled={savingWork}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-5 py-3 text-sm font-semibold text-[#0A0506] hover:bg-white disabled:opacity-60 cursor-pointer"
            >
              {savingWork && <Loader2 className="h-4 w-4 animate-spin" />}
              {t("Publish Work", "نشر العمل في البورتفوليو")}
            </button>
          </form>

          {/* Existing Works for Selected Graduate */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="font-display text-base font-bold text-[#F6F3EE]">
              {activeGraduate
                ? t(
                    `Current Works for ${activeGraduate.nameEn} (${activeGraduate.portfolio.length})`,
                    `الأعمال الحالية لـ ${activeGraduate.nameAr} (${activeGraduate.portfolio.length})`
                  )
                : t("Select a graduate", "اختر خريج")}
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              {(activeGraduate?.portfolio || []).map((w) => (
                <div
                  key={w.id}
                  className="makido-card flex items-center justify-between gap-3 rounded-2xl p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={w.thumbnailUrl}
                      alt={w.titleEn}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#F6F3EE]">
                        {lang === "ar" ? w.titleAr : w.titleEn}
                      </p>
                      <p className="text-[11px] text-[#9AA3A8]">
                        {w.type} · {w.platform}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteWork(w.id)}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-red-500/30 text-red-300 hover:bg-red-950/60 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: LEADS & COURSE BOOKINGS ==================== */}
      {tab === "inquiries" && (
        <div className="mt-8 space-y-3">
          {inquiries.length === 0 ? (
            <div className="makido-card rounded-2xl p-10 text-center text-sm text-[#9AA3A8]">
              {t("No inquiries or bookings yet.", "لا توجد طلبات أو حجوزات حتى الآن.")}
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="makido-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#5A1823] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F6F3EE]">
                      {inq.kind === "course_booking"
                        ? t("Course Booking", "حجز كورس")
                        : inq.kind === "agency_service"
                        ? t("Agency Service", "خدمة وكالة")
                        : t("Hire Graduate", "توظيف خريج")}
                    </span>
                    <span className="font-display text-base font-bold text-[#F6F3EE]">
                      {inq.fullName}
                    </span>
                    <span className="text-xs text-[#9AA3A8]" dir="ltr">
                      {inq.phone}
                    </span>
                  </div>

                  <p className="text-xs text-[#D5CED0]">
                    <strong>{inq.trackOrService}</strong>
                    {inq.graduateName ? ` · Graduate: ${inq.graduateName}` : ""}
                  </p>
                  {inq.notes && <p className="text-xs text-[#9AA3A8]">{inq.notes}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={inq.status}
                    onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value)}
                    className="rounded-full border border-white/20 bg-[#0A0506] px-3 py-1.5 text-xs text-[#F6F3EE]"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="enrolled">Enrolled / Won</option>
                    <option value="closed">Closed</option>
                  </select>

                  <a
                    href={buildWhatsAppLink(
                      `أهلاً ${inq.fullName}، معاك فريق ماكيدو بخصوص طلبك (${inq.trackOrService}).`,
                      inq.phone
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F3EE] px-3.5 py-1.5 text-xs font-semibold text-[#0A0506]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => handleDeleteInquiry(inq.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-500/30 text-red-300 hover:bg-red-950/60 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
