import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDbSchema } from "@/db";
import { graduates } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const gradId = Number(id);
  if (!Number.isInteger(gradId)) {
    return NextResponse.json({ error: "Invalid graduate ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();
    const updates: Record<string, unknown> = {};

    if (typeof body.nameEn === "string") updates.nameEn = body.nameEn.trim();
    if (typeof body.nameAr === "string") updates.nameAr = body.nameAr.trim();
    if (typeof body.roleEn === "string") updates.roleEn = body.roleEn.trim();
    if (typeof body.roleAr === "string") updates.roleAr = body.roleAr.trim();
    if (typeof body.bioEn === "string") updates.bioEn = body.bioEn.trim();
    if (typeof body.bioAr === "string") updates.bioAr = body.bioAr.trim();
    if (typeof body.avatarUrl === "string") updates.avatarUrl = body.avatarUrl.trim();
    if (Array.isArray(body.tracks)) updates.tracks = JSON.stringify(body.tracks);
    if (typeof body.cohort === "string") updates.cohort = body.cohort.trim();
    if (typeof body.instagramUrl === "string") updates.instagramUrl = body.instagramUrl.trim();
    if (typeof body.facebookUrl === "string") updates.facebookUrl = body.facebookUrl.trim();
    if (typeof body.behanceUrl === "string") updates.behanceUrl = body.behanceUrl.trim();
    if (typeof body.whatsapp === "string") updates.whatsapp = body.whatsapp.trim();
    if (typeof body.isCertified === "boolean") updates.isCertified = body.isCertified;
    if (typeof body.isFeatured === "boolean") updates.isFeatured = body.isFeatured;
    if (typeof body.displayOrder === "number") updates.displayOrder = body.displayOrder;

    const [updated] = await db
      .update(graduates)
      .set(updates)
      .where(eq(graduates.id, gradId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Graduate not found" }, { status: 404 });
    }

    return NextResponse.json({ graduate: updated });
  } catch (err) {
    console.error("PATCH /api/graduates/[id] failed:", err);
    return NextResponse.json({ error: "Failed to update graduate" }, { status: 500 });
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
  const gradId = Number(id);
  if (!Number.isInteger(gradId)) {
    return NextResponse.json({ error: "Invalid graduate ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    await db.delete(graduates).where(eq(graduates.id, gradId));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/graduates/[id] failed:", err);
    return NextResponse.json({ error: "Failed to delete graduate" }, { status: 500 });
  }
}
