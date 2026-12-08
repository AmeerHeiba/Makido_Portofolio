import { NextResponse } from "next/server";
import { db, ensureDbSchema } from "@/db";
import { portfolioItems } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { resolveMediaEmbed } from "@/lib/cloudinary";

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();
    const graduateId = Number(body.graduateId);
    const titleEn = String(body.titleEn || "").trim();
    const titleAr = String(body.titleAr || titleEn).trim();
    const thumbnailUrl = String(body.thumbnailUrl || body.mediaUrl || "").trim();
    const mediaUrl = String(body.mediaUrl || body.thumbnailUrl || "").trim();

    if (!Number.isInteger(graduateId) || !titleEn || !thumbnailUrl) {
      return NextResponse.json(
        { error: "Graduate, project title, and thumbnail/media URL are required." },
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
