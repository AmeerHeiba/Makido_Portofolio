import { NextResponse } from "next/server";
import { db, ensureDbSchema } from "@/db";
import { industries } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { getIndustries, slugifyName } from "@/lib/data";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const includeHidden = url.searchParams.get("all") === "1";
    const list = await getIndustries(includeHidden);
    return NextResponse.json({ industries: list });
  } catch (err) {
    console.error("GET /api/industries failed:", err);
    return NextResponse.json({ error: "Failed to load industries" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();
    const nameEn = String(body.nameEn || "").trim();
    const nameAr = String(body.nameAr || nameEn).trim();
    const coverImageUrl = String(body.coverImageUrl || "").trim();

    if (!nameEn || !coverImageUrl) {
      return NextResponse.json(
        { error: "Industry English name and cover image are required." },
        { status: 400 }
      );
    }

    const baseSlug = slugifyName(body.slug || nameEn);
    const existing = await getIndustries(true);
    const slugTaken = existing.some((i) => i.slug === baseSlug);
    const slug = slugTaken ? `${baseSlug}-${Date.now().toString(36).slice(-4)}` : baseSlug;

    const [created] = await db
      .insert(industries)
      .values({
        slug,
        nameEn,
        nameAr,
        subtitleEn: String(body.subtitleEn || "").trim(),
        subtitleAr: String(body.subtitleAr || body.subtitleEn || "").trim(),
        coverImageUrl,
        statValue: String(body.statValue || "+200%").trim(),
        statLabelEn: String(body.statLabelEn || "Client Growth").trim(),
        statLabelAr: String(body.statLabelAr || "نمو العملاء").trim(),
        displayOrder: Number(body.displayOrder) || existing.length + 1,
        isVisible: body.isVisible !== false,
      })
      .returning();

    return NextResponse.json({ industry: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/industries failed:", err);
    return NextResponse.json({ error: "Failed to create industry" }, { status: 500 });
  }
}
