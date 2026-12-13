import { NextResponse } from "next/server";
import { db, ensureDbSchema } from "@/db";
import { testimonials } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { getTestimonials } from "@/lib/data";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const audienceParam = url.searchParams.get("audience");
    const audience =
      audienceParam === "client" || audienceParam === "graduate"
        ? audienceParam
        : undefined;
    const list = await getTestimonials(audience);
    return NextResponse.json({ testimonials: list });
  } catch (err) {
    console.error("GET /api/testimonials failed:", err);
    return NextResponse.json({ error: "Failed to load testimonials" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbSchema();
    const body = await req.json();
    const audience = body.audience === "graduate" ? "graduate" : "client";
    const format =
      body.format === "screenshot" || body.format === "video" ? body.format : "quote";
    const authorNameEn = String(body.authorNameEn || "").trim();
    const authorNameAr = String(body.authorNameAr || authorNameEn).trim();

    if (!authorNameEn) {
      return NextResponse.json(
        { error: "Author name (English) is required." },
        { status: 400 }
      );
    }

    const industryId =
      body.industryId !== null && body.industryId !== undefined && body.industryId !== ""
        ? Number(body.industryId)
        : null;
    const graduateId =
      body.graduateId !== null && body.graduateId !== undefined && body.graduateId !== ""
        ? Number(body.graduateId)
        : null;

    const ratingRaw = Number(body.rating);
    const rating = Number.isFinite(ratingRaw)
      ? Math.min(5, Math.max(1, Math.round(ratingRaw)))
      : 5;

    const [created] = await db
      .insert(testimonials)
      .values({
        audience,
        format,
        authorNameEn,
        authorNameAr,
        roleOrBrandEn: String(body.roleOrBrandEn || "").trim(),
        roleOrBrandAr: String(body.roleOrBrandAr || body.roleOrBrandEn || "").trim(),
        quoteEn: String(body.quoteEn || "").trim(),
        quoteAr: String(body.quoteAr || body.quoteEn || "").trim(),
        mediaUrl: String(body.mediaUrl || "").trim(),
        thumbnailUrl: String(body.thumbnailUrl || body.mediaUrl || "").trim(),
        metricBadge: String(body.metricBadge || "").trim(),
        rating,
        industryId: Number.isInteger(industryId) ? industryId : null,
        trackKey: String(body.trackKey || "").trim(),
        graduateId: Number.isInteger(graduateId) ? graduateId : null,
        isFeatured: body.isFeatured !== false,
        displayOrder: Number(body.displayOrder) || 0,
      })
      .returning();

    return NextResponse.json({ testimonial: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/testimonials failed:", err);
    return NextResponse.json({ error: "Failed to create testimonial" }, { status: 500 });
  }
}
