import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDbSchema } from "@/db";
import { industries } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { slugifyName } from "@/lib/data";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const industryId = Number(id);
  if (!Number.isInteger(industryId)) {
    return NextResponse.json({ error: "Invalid industry ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();
    const updates: Record<string, unknown> = {};

    if (typeof body.nameEn === "string") updates.nameEn = body.nameEn.trim();
    if (typeof body.nameAr === "string") updates.nameAr = body.nameAr.trim();
    if (typeof body.slug === "string" && body.slug.trim()) {
      updates.slug = slugifyName(body.slug);
    }
    if (typeof body.subtitleEn === "string") updates.subtitleEn = body.subtitleEn.trim();
    if (typeof body.subtitleAr === "string") updates.subtitleAr = body.subtitleAr.trim();
    if (typeof body.coverImageUrl === "string") updates.coverImageUrl = body.coverImageUrl.trim();
    if (typeof body.statValue === "string") updates.statValue = body.statValue.trim();
    if (typeof body.statLabelEn === "string") updates.statLabelEn = body.statLabelEn.trim();
    if (typeof body.statLabelAr === "string") updates.statLabelAr = body.statLabelAr.trim();
    if (typeof body.displayOrder === "number") updates.displayOrder = body.displayOrder;
    if (typeof body.isVisible === "boolean") updates.isVisible = body.isVisible;

    const [updated] = await db
      .update(industries)
      .set(updates)
      .where(eq(industries.id, industryId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Industry not found" }, { status: 404 });
    }

    return NextResponse.json({ industry: updated });
  } catch (err) {
    console.error("PATCH /api/industries/[id] failed:", err);
    return NextResponse.json({ error: "Failed to update industry" }, { status: 500 });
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
  const industryId = Number(id);
  if (!Number.isInteger(industryId)) {
    return NextResponse.json({ error: "Invalid industry ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    await db.delete(industries).where(eq(industries.id, industryId));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/industries/[id] failed:", err);
    return NextResponse.json({ error: "Failed to delete industry" }, { status: 500 });
  }
}
