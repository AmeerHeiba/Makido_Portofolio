import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDbSchema } from "@/db";
import { portfolioItems } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { resolveMediaEmbed } from "@/lib/cloudinary";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const itemId = Number(id);
  if (!Number.isInteger(itemId)) {
    return NextResponse.json({ error: "Invalid work ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();
    const updates: Record<string, unknown> = {};

    if ("graduateId" in body) {
      const n = body.graduateId ? Number(body.graduateId) : null;
      updates.graduateId = Number.isInteger(n) && (n as number) > 0 ? n : null;
    }
    if ("industryId" in body) {
      const n = body.industryId ? Number(body.industryId) : null;
      updates.industryId = Number.isInteger(n) && (n as number) > 0 ? n : null;
    }
    if (body.ownerType === "agency" || body.ownerType === "graduate" || body.ownerType === "both") {
      updates.ownerType = body.ownerType;
    }
    if (typeof body.clientName === "string") updates.clientName = body.clientName.trim();
    if (body.type === "campaign" || body.type === "reel" || body.type === "design") {
      updates.type = body.type;
    }
    if (typeof body.titleEn === "string") updates.titleEn = body.titleEn.trim();
    if (typeof body.titleAr === "string") updates.titleAr = body.titleAr.trim();
    if (typeof body.descriptionEn === "string") updates.descriptionEn = body.descriptionEn.trim();
    if (typeof body.descriptionAr === "string") updates.descriptionAr = body.descriptionAr.trim();
    if (typeof body.thumbnailUrl === "string") updates.thumbnailUrl = body.thumbnailUrl.trim();
    if (typeof body.mediaUrl === "string") {
      const mediaUrl = body.mediaUrl.trim();
      updates.mediaUrl = mediaUrl;
      const detected = resolveMediaEmbed(mediaUrl);
      updates.mediaResourceType = detected.isDirectVideo
        ? "video"
        : detected.embedUrl
        ? "embed"
        : "image";
      updates.platform = detected.platform;
    }
    if (Array.isArray(body.metrics)) {
      const cleanMetrics = body.metrics.filter(
        (m: { label?: string; value?: string }) => m?.label && m?.value
      );
      updates.metricsJson = JSON.stringify(cleanMetrics);
    }
    if (typeof body.viewsLabel === "string") updates.viewsLabel = body.viewsLabel.trim();
    if (typeof body.displayOrder === "number") updates.displayOrder = body.displayOrder;

    const [updated] = await db
      .update(portfolioItems)
      .set(updates)
      .where(eq(portfolioItems.id, itemId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Portfolio work not found" }, { status: 404 });
    }

    return NextResponse.json({ item: updated });
  } catch (err) {
    console.error("PATCH /api/portfolio/[id] failed:", err);
    return NextResponse.json({ error: "Failed to update portfolio work" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const itemId = Number(id);
  if (!Number.isInteger(itemId)) {
    return NextResponse.json({ error: "Invalid work ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    await db.delete(portfolioItems).where(eq(portfolioItems.id, itemId));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/portfolio/[id] failed:", err);
    return NextResponse.json({ error: "Failed to delete portfolio work" }, { status: 500 });
  }
}
