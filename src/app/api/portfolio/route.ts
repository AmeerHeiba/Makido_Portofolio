import { NextResponse } from "next/server";
import { db, ensureDbSchema } from "@/db";
import { portfolioItems } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { resolveMediaEmbed } from "@/lib/cloudinary";
import { getAllPortfolioItems } from "@/lib/data";

export async function GET() {
  try {
    const items = await getAllPortfolioItems();
    return NextResponse.json({ items });
  } catch (err) {
    console.error("GET /api/portfolio failed:", err);
    return NextResponse.json({ error: "Failed to load portfolio items" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();

    const graduateIdRaw =
      body.graduateId !== null && body.graduateId !== undefined && body.graduateId !== ""
        ? Number(body.graduateId)
        : null;
    const graduateId = Number.isInteger(graduateIdRaw) && (graduateIdRaw as number) > 0 ? graduateIdRaw : null;

    const industryIdRaw =
      body.industryId !== null && body.industryId !== undefined && body.industryId !== ""
        ? Number(body.industryId)
        : null;
    const industryId = Number.isInteger(industryIdRaw) && (industryIdRaw as number) > 0 ? industryIdRaw : null;

    const ownerType =
      body.ownerType === "agency" || body.ownerType === "graduate" || body.ownerType === "both"
        ? body.ownerType
        : graduateId && industryId
        ? "both"
        : graduateId
        ? "graduate"
        : "agency";

    const titleEn = String(body.titleEn || "").trim();
    const titleAr = String(body.titleAr || titleEn).trim();
    const thumbnailUrl = String(body.thumbnailUrl || body.mediaUrl || "").trim();
    const mediaUrl = String(body.mediaUrl || body.thumbnailUrl || "").trim();

    if (!titleEn || !thumbnailUrl) {
      return NextResponse.json(
        { error: "Project title and thumbnail/media URL are required." },
        { status: 400 }
      );
    }

    if (!graduateId && !industryId) {
      return NextResponse.json(
        { error: "Select at least an Industry or a Graduate for this work." },
        { status: 400 }
      );
    }

    const detected = resolveMediaEmbed(mediaUrl);
    const mediaResourceType =
      body.mediaResourceType ||
      (detected.isDirectVideo ? "video" : detected.embedUrl ? "embed" : "image");

    const platform = body.platform || detected.platform;

    const metrics = Array.isArray(body.metrics)
      ? body.metrics.filter(
          (m: { label?: string; value?: string }) => m?.label && m?.value
        )
      : [];

    const [created] = await db
      .insert(portfolioItems)
      .values({
        graduateId,
        industryId,
        ownerType,
        clientName: String(body.clientName || "").trim(),
        type:
          body.type === "reel" || body.type === "design" ? body.type : "campaign",
        titleEn,
        titleAr,
        descriptionEn: String(body.descriptionEn || "").trim(),
        descriptionAr: String(body.descriptionAr || "").trim(),
        thumbnailUrl,
        mediaUrl,
        mediaResourceType,
        platform,
        metricsJson: JSON.stringify(metrics),
        viewsLabel: String(body.viewsLabel || "").trim(),
        displayOrder: Number(body.displayOrder) || 0,
      })
      .returning();

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/portfolio failed:", err);
    return NextResponse.json({ error: "Failed to add portfolio work" }, { status: 500 });
  }
}
