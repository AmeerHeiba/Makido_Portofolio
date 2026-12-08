import { NextResponse } from "next/server";
import { db, ensureDbSchema } from "@/db";
import { graduates } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { getGraduatesWithPortfolio, slugifyName } from "@/lib/data";

export async function GET() {
  try {
    const list = await getGraduatesWithPortfolio();
    return NextResponse.json({ graduates: list });
  } catch (err) {
    console.error("GET /api/graduates failed:", err);
    return NextResponse.json({ error: "Failed to load graduates" }, { status: 500 });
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
    const avatarUrl = String(body.avatarUrl || "").trim();

    if (!nameEn || !avatarUrl) {
      return NextResponse.json(
        { error: "Graduate English name and portrait image are required." },
        { status: 400 }
      );
    }

    const tracks = Array.isArray(body.tracks) && body.tracks.length > 0
      ? body.tracks
      : ["marketing"];

    const baseSlug = slugifyName(body.slug || nameEn);
    const slug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

    const [created] = await db
      .insert(graduates)
      .values({
        slug,
        nameEn,
        nameAr,
        roleEn: String(body.roleEn || "Creative Specialist").trim(),
        roleAr: String(body.roleAr || "متخصص إبداعي").trim(),
        bioEn: String(body.bioEn || "MAKIDO Certified Graduate.").trim(),
        bioAr: String(body.bioAr || "خريج معتمد من أكاديمية ماكيدو.").trim(),
        avatarUrl,
        tracks: JSON.stringify(tracks),
        cohort: String(body.cohort || "Cohort 2026").trim(),
        instagramUrl: String(body.instagramUrl || "").trim(),
        facebookUrl: String(body.facebookUrl || "").trim(),
        behanceUrl: String(body.behanceUrl || "").trim(),
        whatsapp: String(body.whatsapp || "").trim(),
        isCertified: body.isCertified !== false,
        isFeatured: Boolean(body.isFeatured),
        displayOrder: Number(body.displayOrder) || 0,
      })
      .returning();

    return NextResponse.json({ graduate: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/graduates failed:", err);
    return NextResponse.json({ error: "Failed to create graduate" }, { status: 500 });
  }
}
