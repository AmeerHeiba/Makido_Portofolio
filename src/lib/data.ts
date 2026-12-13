import { db, ensureDbSchema } from "@/db";
import {
  industries,
  graduates,
  portfolioItems,
  testimonials,
  inquiries,
  type IndustryRow,
  type GraduateRow,
  type PortfolioItemRow,
  type TestimonialRow,
  type InquiryRow,
} from "@/db/schema";
import { asc, desc, eq } from "drizzle-orm";
import type { TrackKey } from "./brand";

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface PortfolioItemDTO extends Omit<PortfolioItemRow, "metricsJson"> {
  metrics: PortfolioMetric[];
  industryNameEn?: string;
  industryNameAr?: string;
  industrySlug?: string;
  graduateNameEn?: string;
  graduateNameAr?: string;
  graduateSlug?: string;
}

export interface IndustryDTO extends IndustryRow {
  worksCount: number;
  reelsCount: number;
}

export interface IndustryWithWorksDTO extends IndustryDTO {
  works: PortfolioItemDTO[];
}

export interface GraduateDTO extends Omit<GraduateRow, "tracks"> {
  tracks: TrackKey[];
  portfolio: PortfolioItemDTO[];
}

export interface TestimonialDTO extends TestimonialRow {
  industryNameEn?: string;
  industryNameAr?: string;
  industrySlug?: string;
  graduateSlug?: string;
  graduateAvatarUrl?: string;
  graduateNameEn?: string;
  graduateNameAr?: string;
}

export type { InquiryRow };

export function parseTracks(raw: string): TrackKey[] {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (t): t is TrackKey =>
          t === "marketing" || t === "graphic_design" || t === "reel_making"
      );
    }
  } catch {
    // fallback below
  }
  return [];
}

export function parseMetrics(raw: string | null | undefined): PortfolioMetric[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .filter((m) => m && typeof m.label === "string" && typeof m.value === "string")
        .map((m) => ({ label: m.label, value: m.value }));
    }
  } catch {
    // ignore invalid json
  }
  return [];
}

export function slugifyName(input: string): string {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base || `item-${Date.now().toString(36)}`;
}

export function mapPortfolioItem(
  item: PortfolioItemRow,
  industryMap?: Map<number, IndustryRow>,
  gradMap?: Map<number, GraduateRow>
): PortfolioItemDTO {
  const { metricsJson, ...rest } = item;
  const ind = item.industryId ? industryMap?.get(item.industryId) : undefined;
  const grad = item.graduateId ? gradMap?.get(item.graduateId) : undefined;
  return {
    ...rest,
    metrics: parseMetrics(metricsJson),
    industryNameEn: ind?.nameEn,
    industryNameAr: ind?.nameAr,
    industrySlug: ind?.slug,
    graduateNameEn: grad?.nameEn,
    graduateNameAr: grad?.nameAr,
    graduateSlug: grad?.slug,
  };
}

export async function getIndustries(includeHidden = false): Promise<IndustryDTO[]> {
  await ensureDbSchema();
  const [indRows, itemRows] = await Promise.all([
    db
      .select()
      .from(industries)
      .orderBy(asc(industries.displayOrder), asc(industries.id)),
    db.select().from(portfolioItems),
  ]);

  const counts = new Map<number, { total: number; reels: number }>();
  for (const item of itemRows) {
    if (!item.industryId) continue;
    const prev = counts.get(item.industryId) ?? { total: 0, reels: 0 };
    prev.total += 1;
    if (item.type === "reel") prev.reels += 1;
    counts.set(item.industryId, prev);
  }

  return indRows
    .filter((ind) => includeHidden || ind.isVisible)
    .map((ind) => {
      const c = counts.get(ind.id) ?? { total: 0, reels: 0 };
      return {
        ...ind,
        worksCount: c.total,
        reelsCount: c.reels,
      };
    });
}

export async function getIndustryBySlug(slug: string): Promise<IndustryWithWorksDTO | null> {
  await ensureDbSchema();
  const rows = await db
    .select()
    .from(industries)
    .where(eq(industries.slug, slug))
    .limit(1);
  const ind = rows[0];
  if (!ind) return null;

  const [items, gradRows] = await Promise.all([
    db
      .select()
      .from(portfolioItems)
      .where(eq(portfolioItems.industryId, ind.id))
      .orderBy(asc(portfolioItems.displayOrder), desc(portfolioItems.id)),
    db.select().from(graduates),
  ]);

  const indMap = new Map([[ind.id, ind]]);
  const gradMap = new Map(gradRows.map((g) => [g.id, g]));
  const works = items.map((item) => mapPortfolioItem(item, indMap, gradMap));

  return {
    ...ind,
    worksCount: works.length,
    reelsCount: works.filter((w) => w.type === "reel").length,
    works,
  };
}

export async function getAllPortfolioItems(): Promise<PortfolioItemDTO[]> {
  await ensureDbSchema();
  const [itemRows, indRows, gradRows] = await Promise.all([
    db
      .select()
      .from(portfolioItems)
      .orderBy(asc(portfolioItems.displayOrder), desc(portfolioItems.id)),
    db.select().from(industries),
    db.select().from(graduates),
  ]);

  const indMap = new Map(indRows.map((i) => [i.id, i]));
  const gradMap = new Map(gradRows.map((g) => [g.id, g]));
  return itemRows.map((item) => mapPortfolioItem(item, indMap, gradMap));
}

export async function getGraduatesWithPortfolio(): Promise<GraduateDTO[]> {
  await ensureDbSchema();
  const [gradRows, itemRows, indRows] = await Promise.all([
    db
      .select()
      .from(graduates)
      .orderBy(asc(graduates.displayOrder), desc(graduates.id)),
    db
      .select()
      .from(portfolioItems)
      .orderBy(asc(portfolioItems.displayOrder), desc(portfolioItems.id)),
    db.select().from(industries),
  ]);

  const indMap = new Map(indRows.map((i) => [i.id, i]));
  const gradMap = new Map(gradRows.map((g) => [g.id, g]));

  const itemsByGrad = new Map<number, PortfolioItemDTO[]>();
  for (const row of itemRows) {
    if (!row.graduateId) continue;
    const mapped = mapPortfolioItem(row, indMap, gradMap);
    const list = itemsByGrad.get(row.graduateId) ?? [];
    list.push(mapped);
    itemsByGrad.set(row.graduateId, list);
  }

  return gradRows.map((g) => {
    const { tracks, ...rest } = g;
    return {
      ...rest,
      tracks: parseTracks(tracks),
      portfolio: itemsByGrad.get(g.id) ?? [],
    };
  });
}

export async function getGraduateBySlug(slug: string): Promise<GraduateDTO | null> {
  await ensureDbSchema();
  const rows = await db.select().from(graduates).where(eq(graduates.slug, slug)).limit(1);
  const g = rows[0];
  if (!g) return null;

  const [items, indRows] = await Promise.all([
    db
      .select()
      .from(portfolioItems)
      .where(eq(portfolioItems.graduateId, g.id))
      .orderBy(asc(portfolioItems.displayOrder), desc(portfolioItems.id)),
    db.select().from(industries),
  ]);

  const indMap = new Map(indRows.map((i) => [i.id, i]));
  const gradMap = new Map([[g.id, g]]);

  const { tracks, ...rest } = g;
  return {
    ...rest,
    tracks: parseTracks(tracks),
    portfolio: items.map((item) => mapPortfolioItem(item, indMap, gradMap)),
  };
}

export async function getTestimonials(
  audience?: "client" | "graduate"
): Promise<TestimonialDTO[]> {
  await ensureDbSchema();
  const [rows, indRows, gradRows] = await Promise.all([
    audience
      ? db
          .select()
          .from(testimonials)
          .where(eq(testimonials.audience, audience))
          .orderBy(asc(testimonials.displayOrder), desc(testimonials.id))
      : db
          .select()
          .from(testimonials)
          .orderBy(asc(testimonials.displayOrder), desc(testimonials.id)),
    db.select().from(industries),
    db.select().from(graduates),
  ]);

  const indMap = new Map(indRows.map((i) => [i.id, i]));
  const gradMap = new Map(gradRows.map((g) => [g.id, g]));

  return rows.map((row) => {
    const ind = row.industryId ? indMap.get(row.industryId) : undefined;
    const grad = row.graduateId ? gradMap.get(row.graduateId) : undefined;
    return {
      ...row,
      industryNameEn: ind?.nameEn,
      industryNameAr: ind?.nameAr,
      industrySlug: ind?.slug,
      graduateSlug: grad?.slug,
      graduateAvatarUrl: grad?.avatarUrl,
      graduateNameEn: grad?.nameEn,
      graduateNameAr: grad?.nameAr,
    };
  });
}

export async function getAllInquiries(): Promise<InquiryRow[]> {
  await ensureDbSchema();
  return db.select().from(inquiries).orderBy(desc(inquiries.id));
}
