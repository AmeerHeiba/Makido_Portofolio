import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDbSchema } from "@/db";
import { portfolioItems } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";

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
