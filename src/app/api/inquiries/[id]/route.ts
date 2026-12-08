import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDbSchema } from "@/db";
import { inquiries } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const inquiryId = Number(id);
  if (!Number.isInteger(inquiryId)) {
    return NextResponse.json({ error: "Invalid inquiry ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();
    const status = String(body.status || "new");

    const [updated] = await db
      .update(inquiries)
      .set({ status })
      .where(eq(inquiries.id, inquiryId))
      .returning();

    return NextResponse.json({ inquiry: updated });
  } catch (err) {
    console.error("PATCH /api/inquiries/[id] failed:", err);
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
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
  const inquiryId = Number(id);
  if (!Number.isInteger(inquiryId)) {
    return NextResponse.json({ error: "Invalid inquiry ID" }, { status: 400 });
  }

  try {
    await ensureDbSchema();
    await db.delete(inquiries).where(eq(inquiries.id, inquiryId));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/inquiries/[id] failed:", err);
    return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 });
  }
}
