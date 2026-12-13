import { NextResponse } from "next/server";
import { count } from "drizzle-orm";
import { db, ensureDbSchema } from "@/db";
import { graduates, industries, inquiries, portfolioItems, testimonials } from "@/db/schema";
import { seedDatabaseIfEmpty } from "@/db/seed-data";
import { isAdminAuthenticated } from "@/lib/auth";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbSchema();
    const seeded = await seedDatabaseIfEmpty(db);

    const [indC, gradC, workC, testiC, inqC] = await Promise.all([
      db.select({ total: count() }).from(industries),
      db.select({ total: count() }).from(graduates),
      db.select({ total: count() }).from(portfolioItems),
      db.select({ total: count() }).from(testimonials),
      db.select({ total: count() }).from(inquiries),
    ]);

    const tursoRemote = Boolean(
      process.env.TURSO_DATABASE_URL &&
        !process.env.TURSO_DATABASE_URL.startsWith("file:")
    );

    return NextResponse.json({
      ok: true,
      seeded,
      tursoRemote,
      counts: {
        industries: indC[0]?.total ?? 0,
        graduates: gradC[0]?.total ?? 0,
        portfolioItems: workC[0]?.total ?? 0,
        testimonials: testiC[0]?.total ?? 0,
        inquiries: inqC[0]?.total ?? 0,
      },
    });
  } catch (err) {
    console.error("POST /api/seed failed:", err);
    return NextResponse.json({ error: "Seed failed" }, { status: 500 });
  }
}
