import { NextResponse } from "next/server";
import { db, ensureDbSchema } from "@/db";
import { inquiries } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllInquiries } from "@/lib/data";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const list = await getAllInquiries();
    return NextResponse.json({ inquiries: list });
  } catch (err) {
    console.error("GET /api/inquiries failed:", err);
    return NextResponse.json({ error: "Failed to load inquiries" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await ensureDbSchema();
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    const trackOrService = String(body.trackOrService || "").trim();
    const kind =
      body.kind === "agency_service" || body.kind === "hire_graduate"
        ? body.kind
        : "course_booking";

    if (!fullName || !phone || !trackOrService) {
      return NextResponse.json(
        { error: "Name, phone/WhatsApp, and selected track/service are required." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(inquiries)
      .values({
        kind,
        fullName,
        phone,
        email: String(body.email || "").trim(),
        trackOrService,
        businessIndustry: String(body.businessIndustry || "").trim(),
        graduateId: body.graduateId ? Number(body.graduateId) : null,
        graduateName: String(body.graduateName || "").trim(),
        notes: String(body.notes || "").trim(),
        status: "new",
      })
      .returning();

    return NextResponse.json({ inquiry: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/inquiries failed:", err);
    return NextResponse.json({ error: "Failed to save inquiry" }, { status: 500 });
  }
}
