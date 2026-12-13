import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDbSchema } from "@/db";
import { testimonials } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";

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
    return NextResponse.json({ error: "Invalid testimonial ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();
    const updates: Record<string, unknown> = {};

    if (body.audience === "client" || body.audience === "graduate") {
      updates.audience = body.audience;
    }
    if (body.format === "quote" || body.format === "screenshot" || body.format === "video") {
      updates.format = body.format;
    }
    if (typeof body.authorNameEn === "string") updates.authorNameEn = body.authorNameEn.trim();
    if (typeof body.authorNameAr === "string") updates.authorNameAr = body.authorNameAr.trim();
    if (typeof body.roleOrBrandEn === "string") updates.roleOrBrandEn = body.roleOrBrandEn.trim();
    if (typeof body.roleOrBrandAr === "string") updates.roleOrBrandAr = body.roleOrBrandAr.trim();
    if (typeof body.quoteEn === "string") updates.quoteEn = body.quoteEn.trim();
    if (typeof body.quoteAr === "string") updates.quoteAr = body.quoteAr.trim();
    if (typeof body.mediaUrl === "string") updates.mediaUrl = body.mediaUrl.trim();
    if (typeof body.thumbnailUrl === "string") updates.thumbnailUrl = body.thumbnailUrl.trim();
    if (typeof body.metricBadge === "string") updates.metricBadge = body.metricBadge.trim();
    if (typeof body.rating === "number") {
      updates.rating = Math.min(5, Math.max(1, Math.round(body.rating)));
    }
    if ("industryId" in body) {
      const n = body.industryId ? Number(body.industryId) : null;
      updates.industryId = Number.isInteger(n) ? n : null;
    }
    if (typeof body.trackKey === "string") updates.trackKey = body.trackKey.trim();
    if ("graduateId" in body) {
      const n = body.graduateId ? Number(body.graduateId) : null;
      updates.graduateId = Number.isInteger(n) ? n : null;
    }
    if (typeof body.isFeatured === "boolean") updates.isFeatured = body.isFeatured;
    if (typeof body.displayOrder === "number") updates.displayOrder = body.displayOrder;

    const [updated] = await db
      .update(testimonials)
      .set(updates)
      .where(eq(testimonials.id, itemId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Testimonial not found" }, { status: 404 });
    }

    return NextResponse.json({ testimonial: updated });
  } catch (err) {
    console.error("PATCH /api/testimonials/[id] failed:", err);
    return NextResponse.json({ error: "Failed to update testimonial" }, { status: 500 });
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
    return NextResponse.json({ error: "Invalid testimonial ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    await db.delete(testimonials).where(eq(testimonials.id, itemId));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/testimonials/[id] failed:", err);
    return NextResponse.json({ error: "Failed to delete testimonial" }, { status: 500 });
  }
}
