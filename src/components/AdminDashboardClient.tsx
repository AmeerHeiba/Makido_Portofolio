"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Cloud,
  Database,
  Eye,
  EyeOff,
  FolderKanban,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  MessageSquareQuote,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import type {
  GraduateDTO,
  IndustryDTO,
  InquiryRow,
  PortfolioItemDTO,
  TestimonialDTO,
} from "@/lib/data";
import { MAKIDO_TRACKS, type TrackKey, buildWhatsAppLink } from "@/lib/brand";
import { useLanguage } from "@/lib/i18n";

interface AdminDashboardClientProps {
  authenticated: boolean;
  initialIndustries: IndustryDTO[];
  initialPortfolio: PortfolioItemDTO[];
  initialGraduates: GraduateDTO[];
  initialTestimonials: TestimonialDTO[];
  initialInquiries: InquiryRow[];
  cloudinaryReady: boolean;
  tursoRemote: boolean;
}

type AdminTab = "industries" | "works" | "graduates" | "feedback" | "inquiries";

export function AdminDashboardClient({
  authenticated: initialAuth,
  initialIndustries,
  initialPortfolio,
  initialGraduates,
  initialTestimonials,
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

  const [tab, setTab] = useState<AdminTab>("industries");
  const [industries, setIndustries] = useState<IndustryDTO[]>(initialIndustries);
  const [works, setWorks] = useState<PortfolioItemDTO[]>(initialPortfolio);
  const [graduates, setGraduates] = useState<GraduateDTO[]>(initialGraduates);
  const [testimonials, setTestimonials] = useState<TestimonialDTO[]>(initialTestimonials);
  const [inquiries, setInquiries] = useState<InquiryRow[]>(initialInquiries);
  const [feedback, setFeedback] = useState<string | null>(null);

  // ==================== 1. INDUSTRY FORM STATE (Create + Edit) ====================
  const [editingIndId, setEditingIndId] = useState<number | null>(null);
  const [indNameEn, setIndNameEn] = useState("");
  const [indNameAr, setIndNameAr] = useState("");
  const [indSubEn, setIndSubEn] = useState("");
  const [indSubAr, setIndSubAr] = useState("");
  const [indCoverUrl, setIndCoverUrl] = useState("");
  const [indStatValue, setIndStatValue] = useState("+240%");
  const [indStatLabelEn, setIndStatLabelEn] = useState("Client Growth");
  const [indStatLabelAr, setIndStatLabelAr] = useState("نمو العملاء");
  const [indOrder, setIndOrder] = useState<number>(industries.length + 1);
  const [uploadingIndCover, setUploadingIndCover] = useState(false);
  const [savingInd, setSavingInd] = useState(false);

  // ==================== 2. WORK FORM STATE (Create + Edit, Agency or Graduate) ====================
  const [editingWorkId, setEditingWorkId] = useState<number | null>(null);
  const [workOwnerType, setWorkOwnerType] = useState<"agency" | "graduate" | "both">("agency");
  const [workIndustryId, setWorkIndustryId] = useState<string>(
    initialIndustries[0]?.id ? String(initialIndustries[0].id) : ""
  );
  const [workGradId, setWorkGradId] = useState<string>("");
  const [workClientName, setWorkClientName] = useState("");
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
  const [workFilter, setWorkFilter] = useState<"all" | "agency" | "graduate">("all");

  // ==================== 3. GRADUATE FORM STATE (Create + Edit) ====================
  const [editingGradId, setEditingGradId] = useState<number | null>(null);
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
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [savingGrad, setSavingGrad] = useState(false);

  // ==================== 4. TESTIMONIAL FORM STATE (Create + Edit) ====================
  const [editingTestiId, setEditingTestiId] = useState<number | null>(null);
  const [testiAudience, setTestiAudience] = useState<"client" | "graduate">("client");
  const [testiFormat, setTestiFormat] = useState<"quote" | "screenshot" | "video">("quote");
  const [testiAuthorEn, setTestiAuthorEn] = useState("");
  const [testiAuthorAr, setTestiAuthorAr] = useState("");
  const [testiRoleEn, setTestiRoleEn] = useState("");
  const [testiRoleAr, setTestiRoleAr] = useState("");
  const [testiQuoteEn, setTestiQuoteEn] = useState("");
  const [testiQuoteAr, setTestiQuoteAr] = useState("");
  const [testiMediaUrl, setTestiMediaUrl] = useState("");
  const [testiThumbUrl, setTestiThumbUrl] = useState("");
  const [testiMetric, setTestiMetric] = useState("");
  const [testiRating, setTestiRating] = useState(5);
  const [testiIndustryId, setTestiIndustryId] = useState<string>(
    initialIndustries[0]?.id ? String(initialIndustries[0].id) : ""
  );
  const [testiTrackKey, setTestiTrackKey] = useState<string>("marketing");
  const [testiGradId, setTestiGradId] = useState<string>("");
  const [testiFeatured, setTestiFeatured] = useState(true);
  const [uploadingTestiMedia, setUploadingTestiMedia] = useState(false);
  const [savingTesti, setSavingTesti] = useState(false);
  const [testiFilter, setTestiFilter] = useState<"all" | "client" | "graduate">("all");

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const refreshData = async () => {
    const [indRes, pRes, gRes, tRes, iRes] = await Promise.all([
      fetch("/api/industries?all=1"),
      fetch("/api/portfolio"),
      fetch("/api/graduates"),
      fetch("/api/testimonials"),
      fetch("/api/inquiries"),
    ]);

    if (indRes.ok) {
      const d = await indRes.json();
      setIndustries(d.industries || []);
    }
    if (pRes.ok) {
      const d = await pRes.json();
      setWorks(d.items || []);
    }
    if (gRes.ok) {
      const d = await gRes.json();
      setGraduates(d.graduates || []);
    }
    if (tRes.ok) {
      const d = await tRes.json();
      setTestimonials(d.testimonials || []);
    }
    if (iRes.ok) {
      const d = await iRes.json();
      setInquiries(d.inquiries || []);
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
      setAuthError(err instanceof Error ? err.message : "Login failed");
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
          : t("Uploaded successfully!", "تم رفع الملف بنجاح!")
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  // ==================== INDUSTRIES HANDLERS ====================
  const resetIndForm = () => {
    setEditingIndId(null);
    setIndNameEn("");
    setIndNameAr("");
    setIndSubEn("");
    setIndSubAr("");
    setIndCoverUrl("");
    setIndStatValue("+240%");
    setIndStatLabelEn("Client Growth");
    setIndStatLabelAr("نمو العملاء");
    setIndOrder(industries.length + 1);
  };

  const startEditIndustry = (ind: IndustryDTO) => {
    setEditingIndId(ind.id);
    setIndNameEn(ind.nameEn);
    setIndNameAr(ind.nameAr);
    setIndSubEn(ind.subtitleEn);
    setIndSubAr(ind.subtitleAr);
    setIndCoverUrl(ind.coverImageUrl);
    setIndStatValue(ind.statValue);
    setIndStatLabelEn(ind.statLabelEn);
    setIndStatLabelAr(ind.statLabelAr);
    setIndOrder(ind.displayOrder);
  };

  const handleSaveIndustry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingInd(true);
    try {
      const payload = {
        nameEn: indNameEn,
        nameAr: indNameAr || indNameEn,
        subtitleEn: indSubEn,
        subtitleAr: indSubAr || indSubEn,
        coverImageUrl: indCoverUrl,
        statValue: indStatValue,
        statLabelEn: indStatLabelEn,
        statLabelAr: indStatLabelAr,
        displayOrder: Number(indOrder) || 0,
      };

      const res = await fetch(
        editingIndId ? `/api/industries/${editingIndId}` : "/api/industries",
        {
          method: editingIndId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save industry");

      resetIndForm();
      await refreshData();
      showToast(
        editingIndId
          ? t("Industry updated!", "تم تحديث المجال بنجاح!")
          : t("Industry created!", "تم إضافة المجال بنجاح!")
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error saving industry");
    } finally {
      setSavingInd(false);
    }
  };

  const handleToggleIndustryVisible = async (ind: IndustryDTO) => {
    await fetch(`/api/industries/${ind.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isVisible: !ind.isVisible }),
    });
    await refreshData();
  };

  const handleDeleteIndustry = async (id: number) => {
    if (!window.confirm(t("Delete this industry? Linked works will remain.", "حذف هذا المجال؟ (الأعمال المرتبطة لن تُحذف)"))) {
      return;
    }
    await fetch(`/api/industries/${id}`, { method: "DELETE" });
    if (editingIndId === id) resetIndForm();
    await refreshData();
    showToast(t("Industry removed.", "تم حذف المجال."));
  };

  // ==================== PORTFOLIO WORKS HANDLERS ====================
  const resetWorkForm = () => {
    setEditingWorkId(null);
    setWorkOwnerType("agency");
    setWorkIndustryId(industries[0]?.id ? String(industries[0].id) : "");
    setWorkGradId("");
    setWorkClientName("");
    setWorkType("reel");
    setWorkTitleEn("");
    setWorkTitleAr("");
    setWorkDescEn("");
    setWorkDescAr("");
    setWorkMediaUrl("");
    setWorkThumbUrl("");
    setWorkViews("");
    setMetric1Label("ROAS");
    setMetric1Value("");
    setMetric2Label("Reach");
    setMetric2Value("");
  };

  const startEditWork = (w: PortfolioItemDTO) => {
    setEditingWorkId(w.id);
    setWorkOwnerType(
      w.ownerType === "agency" || w.ownerType === "graduate" || w.ownerType === "both"
        ? w.ownerType
        : w.graduateId
        ? "graduate"
        : "agency"
    );
    setWorkIndustryId(w.industryId ? String(w.industryId) : "");
    setWorkGradId(w.graduateId ? String(w.graduateId) : "");
    setWorkClientName(w.clientName || "");
    setWorkType(w.type === "reel" || w.type === "design" ? w.type : "campaign");
    setWorkTitleEn(w.titleEn);
    setWorkTitleAr(w.titleAr);
    setWorkDescEn(w.descriptionEn || "");
    setWorkDescAr(w.descriptionAr || "");
    setWorkMediaUrl(w.mediaUrl);
    setWorkThumbUrl(w.thumbnailUrl);
    setWorkViews(w.viewsLabel || "");
    setMetric1Label(w.metrics[0]?.label || "ROAS");
    setMetric1Value(w.metrics[0]?.value || "");
    setMetric2Label(w.metrics[1]?.label || "Reach");
    setMetric2Value(w.metrics[1]?.value || "");
  };

  const handleSaveWork = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingWork(true);
    try {
      const metrics = [];
      if (metric1Label && metric1Value) metrics.push({ label: metric1Label, value: metric1Value });
      if (metric2Label && metric2Value) metrics.push({ label: metric2Label, value: metric2Value });

      const payload = {
        ownerType: workOwnerType,
        industryId: workOwnerType !== "graduate" && workIndustryId ? Number(workIndustryId) : null,
        graduateId: workOwnerType !== "agency" && workGradId ? Number(workGradId) : null,
        clientName: workClientName,
        type: workType,
        titleEn: workTitleEn,
        titleAr: workTitleAr || workTitleEn,
        descriptionEn: workDescEn,
        descriptionAr: workDescAr || workDescEn,
        mediaUrl: workMediaUrl || workThumbUrl,
        thumbnailUrl: workThumbUrl || workMediaUrl,
        viewsLabel: workViews,
        metrics,
      };

      const res = await fetch(
        editingWorkId ? `/api/portfolio/${editingWorkId}` : "/api/portfolio",
        {
          method: editingWorkId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save work");

      resetWorkForm();
      await refreshData();
      showToast(
        editingWorkId
          ? t("Portfolio work updated!", "تم تعديل العمل بنجاح!")
          : t("Portfolio work published!", "تم نشر العمل بنجاح!")
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error saving work");
    } finally {
      setSavingWork(false);
    }
  };

  const handleDeleteWork = async (workId: number) => {
    if (!window.confirm(t("Delete this portfolio work?", "هل تريد حذف هذا العمل؟"))) return;
    await fetch(`/api/portfolio/${workId}`, { method: "DELETE" });
    if (editingWorkId === workId) resetWorkForm();
    await refreshData();
    showToast(t("Work deleted.", "تم حذف العمل."));
  };

  // ==================== GRADUATES HANDLERS ====================
  const toggleTrack = (key: TrackKey) => {
    setGradTracks((prev) =>
      prev.includes(key)
        ? prev.length > 1
          ? prev.filter((k) => k !== key)
          : prev
        : [...prev, key]
    );
  };

  const resetGradForm = () => {
    setEditingGradId(null);
    setGradNameEn("");
    setGradNameAr("");
    setGradRoleEn("");
    setGradRoleAr("");
    setGradBioEn("");
    setGradBioAr("");
    setGradCohort("Cohort 05 · 2026");
    setGradAvatarUrl("");
    setGradTracks(["marketing"]);
    setGradIg("");
    setGradFb("");
    setGradBehance("");
    setGradWhatsapp("");
    setGradFeatured(false);
  };

  const startEditGraduate = (g: GraduateDTO) => {
    setEditingGradId(g.id);
    setGradNameEn(g.nameEn);
    setGradNameAr(g.nameAr);
    setGradRoleEn(g.roleEn);
    setGradRoleAr(g.roleAr);
    setGradBioEn(g.bioEn);
    setGradBioAr(g.bioAr);
    setGradCohort(g.cohort);
    setGradAvatarUrl(g.avatarUrl);
    setGradTracks(g.tracks.length > 0 ? g.tracks : ["marketing"]);
    setGradIg(g.instagramUrl || "");
    setGradFb(g.facebookUrl || "");
    setGradBehance(g.behanceUrl || "");
    setGradWhatsapp(g.whatsapp || "");
    setGradFeatured(g.isFeatured);
  };

  const handleSaveGraduate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingGrad(true);
    try {
      const payload = {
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
      };

      const res = await fetch(
        editingGradId ? `/api/graduates/${editingGradId}` : "/api/graduates",
        {
          method: editingGradId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save graduate");

      resetGradForm();
      await refreshData();
      showToast(
        editingGradId
          ? t("Graduate updated!", "تم تعديل بيانات الخريج!")
          : t("Graduate added!", "تمت إضافة الخريج بنجاح!")
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error saving graduate");
    } finally {
      setSavingGrad(false);
    }
  };

  const handleToggleFeaturedGrad = async (grad: GraduateDTO) => {
    await fetch(`/api/graduates/${grad.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFeatured: !grad.isFeatured }),
    });
    await refreshData();
  };

  const handleDeleteGraduate = async (gradId: number) => {
    if (!window.confirm(t("Delete this graduate?", "هل تريد حذف هذا الخريج؟"))) return;
    await fetch(`/api/graduates/${gradId}`, { method: "DELETE" });
    if (editingGradId === gradId) resetGradForm();
    await refreshData();
    showToast(t("Graduate removed.", "تم حذف الخريج."));
  };

  // ==================== TESTIMONIALS HANDLERS ====================
  const resetTestiForm = () => {
    setEditingTestiId(null);
    setTestiAudience("client");
    setTestiFormat("quote");
    setTestiAuthorEn("");
    setTestiAuthorAr("");
    setTestiRoleEn("");
    setTestiRoleAr("");
    setTestiQuoteEn("");
    setTestiQuoteAr("");
    setTestiMediaUrl("");
    setTestiThumbUrl("");
    setTestiMetric("");
    setTestiRating(5);
    setTestiIndustryId(industries[0]?.id ? String(industries[0].id) : "");
    setTestiTrackKey("marketing");
    setTestiGradId("");
    setTestiFeatured(true);
  };

  const startEditTestimonial = (item: TestimonialDTO) => {
    setEditingTestiId(item.id);
    setTestiAudience(item.audience === "graduate" ? "graduate" : "client");
    setTestiFormat(
      item.format === "screenshot" || item.format === "video" ? item.format : "quote"
    );
    setTestiAuthorEn(item.authorNameEn);
    setTestiAuthorAr(item.authorNameAr);
    setTestiRoleEn(item.roleOrBrandEn);
    setTestiRoleAr(item.roleOrBrandAr);
    setTestiQuoteEn(item.quoteEn || "");
    setTestiQuoteAr(item.quoteAr || "");
    setTestiMediaUrl(item.mediaUrl || "");
    setTestiThumbUrl(item.thumbnailUrl || "");
    setTestiMetric(item.metricBadge || "");
    setTestiRating(item.rating || 5);
    setTestiIndustryId(item.industryId ? String(item.industryId) : "");
    setTestiTrackKey(item.trackKey || "marketing");
    setTestiGradId(item.graduateId ? String(item.graduateId) : "");
    setTestiFeatured(item.isFeatured);
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingTesti(true);
    try {
      const payload = {
        audience: testiAudience,
        format: testiFormat,
        authorNameEn: testiAuthorEn,
        authorNameAr: testiAuthorAr || testiAuthorEn,
        roleOrBrandEn: testiRoleEn,
        roleOrBrandAr: testiRoleAr || testiRoleEn,
        quoteEn: testiQuoteEn,
        quoteAr: testiQuoteAr || testiQuoteEn,
        mediaUrl: testiMediaUrl,
        thumbnailUrl: testiThumbUrl || testiMediaUrl,
        metricBadge: testiMetric,
        rating: testiRating,
        industryId: testiAudience === "client" && testiIndustryId ? Number(testiIndustryId) : null,
        trackKey: testiAudience === "graduate" ? testiTrackKey : "",
        graduateId: testiAudience === "graduate" && testiGradId ? Number(testiGradId) : null,
        isFeatured: testiFeatured,
      };

      const res = await fetch(
        editingTestiId ? `/api/testimonials/${editingTestiId}` : "/api/testimonials",
        {
          method: editingTestiId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save feedback");

      resetTestiForm();
      await refreshData();
      showToast(
        editingTestiId
          ? t("Feedback updated!", "تم تعديل الرأي بنجاح!")
          : t("Feedback published!", "تم نشر الرأي بنجاح!")
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error saving feedback");
    } finally {
      setSavingTesti(false);
    }
  };

  const handleDeleteTestimonial = async (id: number) => {
    if (!window.confirm(t("Delete this feedback entry?", "هل تريد حذف هذا التقييم؟"))) return;
    await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    if (editingTestiId === id) resetTestiForm();
    await refreshData();
    showToast(t("Feedback deleted.", "تم حذف التقييم."));
  };

  // ==================== INQUIRIES HANDLERS ====================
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
              "Sign in to manage industries, agency & graduate works, dual feedback, and leads.",
              "سجّل الدخول لإدارة المجالات، أعمال الوكالة والخريجين، الفيدباك، والطلبات."
            )}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="makido-input px-4 py-3 text-sm"
            />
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
  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;
  const visibleWorks = works.filter((w) => {
    if (workFilter === "all") return true;
    if (workFilter === "agency") return w.ownerType === "agency" || w.ownerType === "both";
    return w.ownerType === "graduate" || w.ownerType === "both";
  });
  const visibleTestis = testimonials.filter((x) =>
    testiFilter === "all" ? true : x.audience === testiFilter
  );

  return (
    <div className="makido-container py-10">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9AA3A8] uppercase">
            <span className="makido-square-bullet" />
            {t("MAKIDO v2 CONSOLE", "لوحة إدارة وكالة وأكاديمية ماكيدو")}
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#F6F3EE]">
            {t("Admin Dashboard", "لوحة التحكم")}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-[#F6F3EE]">
            <Database className="h-3.5 w-3.5 text-[#9AA3A8]" />
            {tursoRemote ? "Turso Cloud" : "Local SQLite"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-[#F6F3EE]">
            <Cloud className="h-3.5 w-3.5 text-[#9AA3A8]" />
            {cloudinaryReady ? "Cloudinary Active" : "Local Upload"}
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
        <div className="mt-4 rounded-2xl border border-[#8A2536] bg-[#5A1823]/40 px-4 py-3 text-sm font-medium text-[#F6F3EE]">
          {feedback}
        </div>
      )}

      {/* Clean 5-Tab Bar */}
      <div className="mt-7 flex flex-wrap gap-2 border-b border-white/10 pb-5">
        {(
          [
            { key: "industries", icon: Briefcase, en: "Industries", ar: "المجالات", count: industries.length },
            { key: "works", icon: FolderKanban, en: "Works & Reels", ar: "الأعمال والريلز", count: works.length },
            { key: "graduates", icon: Users, en: "Graduates", ar: "الخريجين", count: graduates.length },
            { key: "feedback", icon: MessageSquareQuote, en: "Feedback", ar: "الفيدباك", count: testimonials.length },
            { key: "inquiries", icon: Inbox, en: "Leads", ar: "الطلبات", count: newInquiriesCount },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                tab === item.key ? "makido-pill-active" : "makido-pill"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t(item.en, item.ar)}</span>
              <span className="rounded-full bg-black/30 px-2 py-0.5 text-[10px]" dir="ltr">
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: INDUSTRIES ==================== */}
      {tab === "industries" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={handleSaveIndustry} className="makido-card space-y-4 rounded-3xl p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#F6F3EE]">
                {editingIndId ? t("Edit Industry", "تعديل المجال") : t("Add Business Industry", "إضافة مجال بيزنس")}
              </h2>
              {editingIndId && (
                <button
                  type="button"
                  onClick={resetIndForm}
                  className="inline-flex items-center gap-1 text-xs text-[#9AA3A8] hover:text-[#F6F3EE] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  {t("Cancel", "إلغاء")}
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={indNameEn}
                onChange={(e) => setIndNameEn(e.target.value)}
                placeholder="Name (EN) * e.g. Food & Drinks"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                value={indNameAr}
                onChange={(e) => setIndNameAr(e.target.value)}
                placeholder="الاسم بالعربي (مطاعم وكافيهات)"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={indSubEn}
                onChange={(e) => setIndSubEn(e.target.value)}
                placeholder="Subtitle (EN)"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                value={indSubAr}
                onChange={(e) => setIndSubAr(e.target.value)}
                placeholder="وصف مختصر بالعربي"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center justify-between text-xs text-[#9AA3A8]">
                <span>{t("Cover Image *", "صورة غلاف المجال *")}</span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] hover:bg-white/10">
                  {uploadingIndCover ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
                  {t("Upload", "رفع صورة")}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadFile(f, (r) => setIndCoverUrl(r.url), setUploadingIndCover);
                    }}
                  />
                </label>
              </label>
              <input
                type="url"
                required
                dir="ltr"
                value={indCoverUrl}
                onChange={(e) => setIndCoverUrl(e.target.value)}
                placeholder="https://..."
                className="makido-input px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                dir="ltr"
                value={indStatValue}
                onChange={(e) => setIndStatValue(e.target.value)}
                placeholder="+310%"
                className="makido-input px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={indStatLabelEn}
                onChange={(e) => setIndStatLabelEn(e.target.value)}
                placeholder="Stat Label (EN)"
                className="makido-input px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={indStatLabelAr}
                onChange={(e) => setIndStatLabelAr(e.target.value)}
                placeholder="وصف الرقم"
                className="makido-input px-3 py-2 text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={savingInd}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-5 py-3 text-sm font-semibold text-[#0A0506] hover:bg-white disabled:opacity-60 cursor-pointer"
            >
              {savingInd ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              {editingIndId ? t("Save Changes", "حفظ التعديلات") : t("Add Industry", "إضافة المجال")}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {industries.map((ind) => (
              <div
                key={ind.id}
                className="makido-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={ind.coverImageUrl}
                    alt={ind.nameEn}
                    className="h-14 w-20 rounded-xl object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#F6F3EE]">
                        {lang === "ar" ? ind.nameAr : ind.nameEn}
                      </span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-[#D8D1D3]" dir="ltr">
                        {ind.worksCount} works · {ind.statValue}
                      </span>
                    </div>
                    <Link
                      href={`/work/${ind.slug}`}
                      className="text-xs text-[#9AA3A8] underline decoration-[#5A1823] underline-offset-4 hover:text-[#F6F3EE]"
                      dir="ltr"
                    >
                      /work/{ind.slug}
                    </Link>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleIndustryVisible(ind)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#C2C8CC] hover:text-[#F6F3EE] cursor-pointer"
                    title="Toggle visibility"
                  >
                    {ind.isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5 opacity-50" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => startEditIndustry(ind)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#C2C8CC] hover:border-[#8A2536] hover:text-[#F6F3EE] cursor-pointer"
                    title="Edit"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteIndustry(ind.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#9AA3A8] hover:border-red-500/60 hover:text-red-300 cursor-pointer"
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

      {/* ==================== TAB 2: PORTFOLIO WORKS (AGENCY + GRADUATES + EDIT) ==================== */}
      {tab === "works" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={handleSaveWork} className="makido-card space-y-4 rounded-3xl p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#F6F3EE]">
                {editingWorkId ? t("Edit Portfolio Work", "تعديل العمل") : t("Publish Work / Reel", "نشر عمل أو ريل جديد")}
              </h2>
              {editingWorkId && (
                <button
                  type="button"
                  onClick={resetWorkForm}
                  className="inline-flex items-center gap-1 text-xs text-[#9AA3A8] hover:text-[#F6F3EE] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  {t("Cancel", "إلغاء")}
                </button>
              )}
            </div>

            {/* Owner Type Switcher */}
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { key: "agency", en: "Agency Work", ar: "عمل وكالة" },
                  { key: "graduate", en: "Graduate Work", ar: "عمل خريج" },
                  { key: "both", en: "Both", ar: "الاثنين" },
                ] as const
              ).map((o) => (
                <button
                  key={o.key}
                  type="button"
                  onClick={() => setWorkOwnerType(o.key)}
                  className={`rounded-xl py-2 text-xs font-semibold cursor-pointer ${
                    workOwnerType === o.key ? "makido-pill-active" : "makido-pill"
                  }`}
                >
                  {t(o.en, o.ar)}
                </button>
              ))}
            </div>

            {/* Industry & Graduate Selectors */}
            <div className="grid gap-3 sm:grid-cols-2">
              {workOwnerType !== "graduate" && (
                <select
                  value={workIndustryId}
                  onChange={(e) => setWorkIndustryId(e.target.value)}
                  className="makido-input px-3 py-2.5 text-xs"
                >
                  <option value="" className="bg-[#0A0506]">
                    {t("Select Industry...", "اختر المجال...")}
                  </option>
                  {industries.map((ind) => (
                    <option key={ind.id} value={ind.id} className="bg-[#0A0506]">
                      {lang === "ar" ? ind.nameAr : ind.nameEn}
                    </option>
                  ))}
                </select>
              )}

              {workOwnerType !== "agency" && (
                <select
                  value={workGradId}
                  onChange={(e) => setWorkGradId(e.target.value)}
                  className="makido-input px-3 py-2.5 text-xs"
                >
                  <option value="" className="bg-[#0A0506]">
                    {t("Select Graduate...", "اختر الخريج...")}
                  </option>
                  {graduates.map((g) => (
                    <option key={g.id} value={g.id} className="bg-[#0A0506]">
                      {lang === "ar" ? g.nameAr : g.nameEn}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={workType}
                onChange={(e) => setWorkType(e.target.value as "campaign" | "reel" | "design")}
                className="makido-input px-3 py-2.5 text-xs"
              >
                <option value="reel" className="bg-[#0A0506]">Reel (9:16)</option>
                <option value="design" className="bg-[#0A0506]">Graphic Design</option>
                <option value="campaign" className="bg-[#0A0506]">Ad Campaign</option>
              </select>
              <input
                type="text"
                value={workClientName}
                onChange={(e) => setWorkClientName(e.target.value)}
                placeholder={t("Client Brand (e.g. Kairo Brew)", "اسم العميل / البراند")}
                className="makido-input px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={workTitleEn}
                onChange={(e) => setWorkTitleEn(e.target.value)}
                placeholder="Project Title (EN) *"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                value={workTitleAr}
                onChange={(e) => setWorkTitleAr(e.target.value)}
                placeholder="عنوان المشروع بالعربي"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Media Upload / URL */}
            <div className="space-y-2">
              <label className="flex items-center justify-between text-xs text-[#9AA3A8]">
                <span>{t("Media URL / IG or FB Reel", "لينك الفيديو / الصورة أو رفع مباشر")}</span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] hover:bg-white/10">
                  {uploadingMedia ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
                  {t("Upload File", "رفع ملف")}
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f)
                        uploadFile(
                          f,
                          (r) => {
                            setWorkMediaUrl(r.url);
                            if (!workThumbUrl) setWorkThumbUrl(r.thumbnailUrl);
                          },
                          setUploadingMedia
                        );
                    }}
                  />
                </label>
              </label>
              <input
                type="url"
                dir="ltr"
                value={workMediaUrl}
                onChange={(e) => setWorkMediaUrl(e.target.value)}
                placeholder="https://www.instagram.com/reel/... OR Cloudinary URL"
                className="makido-input px-3.5 py-2.5 text-xs"
              />
            </div>

            {/* Thumbnail Upload / URL */}
            <div className="space-y-2">
              <label className="flex items-center justify-between text-xs text-[#9AA3A8]">
                <span>{t("Cover Thumbnail *", "صورة الغلاف *")}</span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] hover:bg-white/10">
                  {uploadingThumb ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
                  {t("Upload Cover", "رفع غلاف")}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadFile(f, (r) => setWorkThumbUrl(r.url), setUploadingThumb);
                    }}
                  />
                </label>
              </label>
              <input
                type="url"
                required
                dir="ltr"
                value={workThumbUrl}
                onChange={(e) => setWorkThumbUrl(e.target.value)}
                placeholder="Thumbnail image URL"
                className="makido-input px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                dir="ltr"
                value={workViews}
                onChange={(e) => setWorkViews(e.target.value)}
                placeholder="82K views"
                className="makido-input px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={metric1Label}
                onChange={(e) => setMetric1Label(e.target.value)}
                placeholder="Metric 1"
                className="makido-input px-3 py-2 text-xs"
              />
              <input
                type="text"
                dir="ltr"
                value={metric1Value}
                onChange={(e) => setMetric1Value(e.target.value)}
                placeholder="+4.2x"
                className="makido-input px-3 py-2 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <textarea
                rows={2}
                value={workDescEn}
                onChange={(e) => setWorkDescEn(e.target.value)}
                placeholder="Short description (EN)"
                className="makido-input px-3 py-2 text-xs"
              />
              <textarea
                rows={2}
                value={workDescAr}
                onChange={(e) => setWorkDescAr(e.target.value)}
                placeholder="وصف مختصر بالعربي"
                className="makido-input px-3 py-2 text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={savingWork}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-5 py-3 text-sm font-semibold text-[#0A0506] hover:bg-white disabled:opacity-60 cursor-pointer"
            >
              {savingWork ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              {editingWorkId ? t("Update Work", "حفظ التعديلات") : t("Publish Work", "نشر العمل")}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {(["all", "agency", "graduate"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setWorkFilter(f)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer ${
                    workFilter === f ? "makido-pill-active" : "makido-pill"
                  }`}
                >
                  {f === "all"
                    ? t("All", "الكل")
                    : f === "agency"
                    ? t("Agency Works", "أعمال الوكالة")
                    : t("Graduates Works", "أعمال الخريجين")}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {visibleWorks.map((w) => (
                <div
                  key={w.id}
                  className="makido-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={w.thumbnailUrl}
                      alt={w.titleEn}
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-display text-sm font-bold text-[#F6F3EE]">
                          {lang === "ar" ? w.titleAr : w.titleEn}
                        </span>
                        <span className="rounded-full bg-[#5A1823]/70 px-2 py-0.5 text-[10px] uppercase text-[#F6F3EE]">
                          {w.type}
                        </span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap gap-2 text-xs text-[#9AA3A8]">
                        {w.industryNameEn && (
                          <span>{lang === "ar" ? w.industryNameAr : w.industryNameEn}</span>
                        )}
                        {w.graduateNameEn && (
                          <span>· {lang === "ar" ? w.graduateNameAr : w.graduateNameEn}</span>
                        )}
                        {w.clientName && <span>· {w.clientName}</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEditWork(w)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#C2C8CC] hover:border-[#8A2536] hover:text-[#F6F3EE] cursor-pointer"
                      title="Edit work"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteWork(w.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#9AA3A8] hover:border-red-500/60 hover:text-red-300 cursor-pointer"
                      title="Delete work"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: GRADUATES (WITH EDIT FLOW) ==================== */}
      {tab === "graduates" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={handleSaveGraduate} className="makido-card space-y-4 rounded-3xl p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#F6F3EE]">
                {editingGradId ? t("Edit Graduate", "تعديل بيانات الخريج") : t("Add Graduate", "إضافة خريج جديد")}
              </h2>
              {editingGradId && (
                <button
                  type="button"
                  onClick={resetGradForm}
                  className="inline-flex items-center gap-1 text-xs text-[#9AA3A8] hover:text-[#F6F3EE] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  {t("Cancel", "إلغاء")}
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={gradNameEn}
                onChange={(e) => setGradNameEn(e.target.value)}
                placeholder="Name (EN) *"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                value={gradNameAr}
                onChange={(e) => setGradNameAr(e.target.value)}
                placeholder="الاسم بالعربي"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={gradRoleEn}
                onChange={(e) => setGradRoleEn(e.target.value)}
                placeholder="Role (EN)"
                className="makido-input px-3.5 py-2.5 text-xs"
              />
              <input
                type="text"
                value={gradRoleAr}
                onChange={(e) => setGradRoleAr(e.target.value)}
                placeholder="المسمى بالعربي"
                className="makido-input px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {MAKIDO_TRACKS.map((tr) => (
                <button
                  key={tr.key}
                  type="button"
                  onClick={() => toggleTrack(tr.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    gradTracks.includes(tr.key) ? "makido-pill-active" : "makido-pill"
                  }`}
                >
                  {lang === "ar" ? tr.titleAr : tr.titleEn}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <label className="flex items-center justify-between text-xs text-[#9AA3A8]">
                <span>{t("Portrait Image *", "صورة الخريج *")}</span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] hover:bg-white/10">
                  {uploadingAvatar ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
                  {t("Upload", "رفع صورة")}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadFile(f, (r) => setGradAvatarUrl(r.url), setUploadingAvatar);
                    }}
                  />
                </label>
              </label>
              <input
                type="url"
                required
                dir="ltr"
                value={gradAvatarUrl}
                onChange={(e) => setGradAvatarUrl(e.target.value)}
                placeholder="https://..."
                className="makido-input px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <textarea
                rows={2}
                value={gradBioEn}
                onChange={(e) => setGradBioEn(e.target.value)}
                placeholder="Short bio (EN)"
                className="makido-input px-3 py-2 text-xs"
              />
              <textarea
                rows={2}
                value={gradBioAr}
                onChange={(e) => setGradBioAr(e.target.value)}
                placeholder="نبذة بالعربي"
                className="makido-input px-3 py-2 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={gradCohort}
                onChange={(e) => setGradCohort(e.target.value)}
                placeholder="Cohort 05 · 2026"
                className="makido-input px-3.5 py-2 text-xs"
              />
              <input
                type="text"
                dir="ltr"
                value={gradWhatsapp}
                onChange={(e) => setGradWhatsapp(e.target.value)}
                placeholder="WhatsApp (2010...)"
                className="makido-input px-3.5 py-2 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="url"
                dir="ltr"
                value={gradIg}
                onChange={(e) => setGradIg(e.target.value)}
                placeholder="Instagram URL"
                className="makido-input px-3.5 py-2 text-xs"
              />
              <input
                type="url"
                dir="ltr"
                value={gradFb}
                onChange={(e) => setGradFb(e.target.value)}
                placeholder="Facebook URL"
                className="makido-input px-3.5 py-2 text-xs"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#C2C8CC]">
              <input
                type="checkbox"
                checked={gradFeatured}
                onChange={(e) => setGradFeatured(e.target.checked)}
                className="accent-[#8A2536]"
              />
              {t("Featured Graduate", "خريج مميز")}
            </label>

            <button
              type="submit"
              disabled={savingGrad}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-5 py-3 text-sm font-semibold text-[#0A0506] hover:bg-white disabled:opacity-60 cursor-pointer"
            >
              {savingGrad ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              {editingGradId ? t("Save Changes", "حفظ التعديلات") : t("Add Graduate", "إضافة الخريج")}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {graduates.map((g) => (
              <div
                key={g.id}
                className="makido-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={g.avatarUrl}
                    alt={g.nameEn}
                    className="h-12 w-12 rounded-xl object-cover object-top"
                  />
                  <div>
                    <div className="font-display text-sm font-bold text-[#F6F3EE]">
                      {lang === "ar" ? g.nameAr : g.nameEn}
                    </div>
                    <div className="text-xs text-[#9AA3A8]">
                      {g.cohort} · {g.portfolio.length} {t("works", "أعمال")}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleFeaturedGrad(g)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer ${
                      g.isFeatured
                        ? "border-[#8A2536] bg-[#5A1823]/70 text-[#F6F3EE]"
                        : "border-white/15 text-[#9AA3A8]"
                    }`}
                    title="Toggle Featured"
                  >
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={() => startEditGraduate(g)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#C2C8CC] hover:border-[#8A2536] hover:text-[#F6F3EE] cursor-pointer"
                    title="Edit graduate"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteGraduate(g.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#9AA3A8] hover:border-red-500/60 hover:text-red-300 cursor-pointer"
                    title="Delete graduate"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 4: DUAL FEEDBACK (CLIENTS & GRADUATES) ==================== */}
      {tab === "feedback" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={handleSaveTestimonial} className="makido-card space-y-4 rounded-3xl p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#F6F3EE]">
                {editingTestiId ? t("Edit Feedback", "تعديل الفيدباك") : t("Add Client / Graduate Feedback", "إضافة رأي عميل أو خريج")}
              </h2>
              {editingTestiId && (
                <button
                  type="button"
                  onClick={resetTestiForm}
                  className="inline-flex items-center gap-1 text-xs text-[#9AA3A8] hover:text-[#F6F3EE] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  {t("Cancel", "إلغاء")}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTestiAudience("client")}
                className={`rounded-xl py-2 text-xs font-semibold cursor-pointer ${
                  testiAudience === "client" ? "makido-pill-active" : "makido-pill"
                }`}
              >
                {t("Agency Client", "عميل وكالة")}
              </button>
              <button
                type="button"
                onClick={() => setTestiAudience("graduate")}
                className={`rounded-xl py-2 text-xs font-semibold cursor-pointer ${
                  testiAudience === "graduate" ? "makido-pill-active" : "makido-pill"
                }`}
              >
                {t("Academy Graduate", "خريج كورس")}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(["quote", "screenshot", "video"] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setTestiFormat(fmt)}
                  className={`rounded-xl py-1.5 text-[11px] font-semibold uppercase cursor-pointer ${
                    testiFormat === fmt ? "makido-pill-active" : "makido-pill"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={testiAuthorEn}
                onChange={(e) => setTestiAuthorEn(e.target.value)}
                placeholder="Name (EN) *"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                value={testiAuthorAr}
                onChange={(e) => setTestiAuthorAr(e.target.value)}
                placeholder="الاسم بالعربي"
                className="makido-input px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={testiRoleEn}
                onChange={(e) => setTestiRoleEn(e.target.value)}
                placeholder="Brand / Role (EN)"
                className="makido-input px-3.5 py-2 text-xs"
              />
              <input
                type="text"
                value={testiRoleAr}
                onChange={(e) => setTestiRoleAr(e.target.value)}
                placeholder="البراند / الدفعة بالعربي"
                className="makido-input px-3.5 py-2 text-xs"
              />
            </div>

            {testiAudience === "client" ? (
              <select
                value={testiIndustryId}
                onChange={(e) => setTestiIndustryId(e.target.value)}
                className="makido-input px-3.5 py-2.5 text-xs"
              >
                <option value="" className="bg-[#0A0506]">
                  {t("Link to Industry (optional)", "ربط بمجال (اختياري)")}
                </option>
                {industries.map((ind) => (
                  <option key={ind.id} value={ind.id} className="bg-[#0A0506]">
                    {lang === "ar" ? ind.nameAr : ind.nameEn}
                  </option>
                ))}
              </select>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={testiTrackKey}
                  onChange={(e) => setTestiTrackKey(e.target.value)}
                  className="makido-input px-3 py-2.5 text-xs"
                >
                  {MAKIDO_TRACKS.map((tr) => (
                    <option key={tr.key} value={tr.key} className="bg-[#0A0506]">
                      {lang === "ar" ? tr.titleAr : tr.titleEn}
                    </option>
                  ))}
                </select>
                <select
                  value={testiGradId}
                  onChange={(e) => setTestiGradId(e.target.value)}
                  className="makido-input px-3 py-2.5 text-xs"
                >
                  <option value="" className="bg-[#0A0506]">
                    {t("Link Graduate Portfolio...", "ربط ببورتفوليو خريج...")}
                  </option>
                  {graduates.map((g) => (
                    <option key={g.id} value={g.id} className="bg-[#0A0506]">
                      {lang === "ar" ? g.nameAr : g.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <textarea
                rows={3}
                value={testiQuoteEn}
                onChange={(e) => setTestiQuoteEn(e.target.value)}
                placeholder="Quote (EN)"
                className="makido-input px-3 py-2 text-xs"
              />
              <textarea
                rows={3}
                value={testiQuoteAr}
                onChange={(e) => setTestiQuoteAr(e.target.value)}
                placeholder="نص الرأي بالعربي"
                className="makido-input px-3 py-2 text-xs"
              />
            </div>

            {testiFormat !== "quote" && (
              <div className="space-y-2">
                <label className="flex items-center justify-between text-xs text-[#9AA3A8]">
                  <span>{t("Screenshot / Video URL", "سكرين شوت واتساب أو فيديو")}</span>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-[#F6F3EE] hover:bg-white/10">
                    {uploadingTestiMedia ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
                    {t("Upload", "رفع")}
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f)
                          uploadFile(
                            f,
                            (r) => {
                              setTestiMediaUrl(r.url);
                              setTestiThumbUrl(r.thumbnailUrl);
                            },
                            setUploadingTestiMedia
                          );
                      }}
                    />
                  </label>
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={testiMediaUrl}
                  onChange={(e) => setTestiMediaUrl(e.target.value)}
                  placeholder="https://..."
                  className="makido-input px-3.5 py-2 text-xs"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={testiMetric}
                onChange={(e) => setTestiMetric(e.target.value)}
                placeholder={t("Metric Badge (e.g. 4.2x ROAS)", "نتيجة مميزة (مثلاً +310%)")}
                className="makido-input px-3 py-2 text-xs"
              />
              <select
                value={testiRating}
                onChange={(e) => setTestiRating(Number(e.target.value))}
                className="makido-input px-3 py-2 text-xs"
              >
                {[5, 4, 3].map((r) => (
                  <option key={r} value={r} className="bg-[#0A0506]">
                    {r} Stars
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={savingTesti}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F3EE] px-5 py-3 text-sm font-semibold text-[#0A0506] hover:bg-white disabled:opacity-60 cursor-pointer"
            >
              {savingTesti ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              {editingTestiId ? t("Save Feedback", "حفظ التعديل") : t("Publish Feedback", "نشر الرأي")}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {(["all", "client", "graduate"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setTestiFilter(f)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer ${
                    testiFilter === f ? "makido-pill-active" : "makido-pill"
                  }`}
                >
                  {f === "all"
                    ? t("All", "الكل")
                    : f === "client"
                    ? t("Agency Clients", "عملاء الوكالة")
                    : t("Academy Graduates", "خريجي الكورسات")}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {visibleTestis.map((item) => (
                <div
                  key={item.id}
                  className="makido-card flex flex-wrap items-start justify-between gap-4 rounded-2xl p-4"
                >
                  <div className="max-w-lg">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#F6F3EE]">
                        {lang === "ar" ? item.authorNameAr : item.authorNameEn}
                      </span>
                      <span className="rounded-full bg-[#5A1823]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#F6F3EE]">
                        {item.audience} · {item.format}
                      </span>
                      {item.metricBadge && (
                        <span className="rounded-full bg-[#5A1823]/60 px-2 py-0.5 text-[10px] text-[#F6F3EE]">
                          {item.metricBadge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs text-[#A8B0B5]">
                      {lang === "ar" ? item.quoteAr : item.quoteEn}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEditTestimonial(item)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#C2C8CC] hover:border-[#8A2536] hover:text-[#F6F3EE] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#9AA3A8] hover:border-red-500/60 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 5: INQUIRIES & LEADS ==================== */}
      {tab === "inquiries" && (
        <div className="mt-8 space-y-4">
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className="makido-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-base font-bold text-[#F6F3EE]">
                    {inq.fullName}
                  </span>
                  <span className="rounded-full bg-[#5A1823]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#F6F3EE]">
                    {inq.kind.replace("_", " ")}
                  </span>
                  {inq.businessIndustry && (
                    <span className="rounded-full border border-[#8A2536]/60 bg-[#5A1823]/40 px-2.5 py-0.5 text-[11px] text-[#F6F3EE]">
                      {inq.businessIndustry}
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#C2C8CC]">
                  <span dir="ltr">{inq.phone}</span> · {inq.trackOrService}
                </div>
                {inq.notes && <p className="text-xs text-[#9AA3A8]">{inq.notes}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={inq.status}
                  onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value)}
                  className="makido-input w-auto px-3 py-1.5 text-xs"
                >
                  <option value="new" className="bg-[#0A0506]">New</option>
                  <option value="contacted" className="bg-[#0A0506]">Contacted</option>
                  <option value="enrolled" className="bg-[#0A0506]">Enrolled / Won</option>
                  <option value="closed" className="bg-[#0A0506]">Closed</option>
                </select>

                <a
                  href={buildWhatsAppLink(
                    `مرحباً ${inq.fullName}، معاك فريق ماكيدو بخصوص طلبك (${inq.trackOrService}${
                      inq.businessIndustry ? ` — ${inq.businessIndustry}` : ""
                    }).`,
                    inq.phone
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="makido-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => handleDeleteInquiry(inq.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#9AA3A8] hover:border-red-500/60 hover:text-red-300 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
