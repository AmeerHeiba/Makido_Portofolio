import { db, ensureDbSchema } from "@/db";
import { graduates, portfolioItems, inquiries, type GraduateRow, type PortfolioItemRow } from "@/db/schema";
import { asc, desc, eq } from "drizzle-orm";
import type { TrackKey } from "./brand";

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface PortfolioItemDTO extends Omit<PortfolioItemRow, "metricsJson"> {
  metrics: PortfolioMetric[];
}

export interface GraduateDTO extends Omit<GraduateRow, "tracks"> {
  tracks: TrackKey[];
  portfolio: PortfolioItemDTO[];
}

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
  return base || `graduate-${Date.now().toString(36)}`;
}

export function mapPortfolioItem(item: PortfolioItemRow): PortfolioItemDTO {
  const { metricsJson, ...rest } = item;
  return {
    ...rest,
    metrics: parseMetrics(metricsJson),
  };
}

export async function getGraduatesWithPortfolio(): Promise<GraduateDTO[]> {
  await ensureDbSchema();
  const [gradRows, itemRows] = await Promise.all([
    db
      .select()
      .from(graduates)
      .orderBy(asc(graduates.displayOrder), desc(graduates.id)),
    db
      .select()
      .from(portfolioItems)
      .orderBy(asc(portfolioItems.displayOrder), desc(portfolioItems.id)),
  ]);

  const itemsByGrad = new Map<number, PortfolioItemDTO[]>();
  for (const row of itemRows) {
    const mapped = mapPortfolioItem(row);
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

  const items = await db
    .select()
    .from(portfolioItems)
    .where(eq(portfolioItems.graduateId, g.id))
    .orderBy(asc(portfolioItems.displayOrder), desc(portfolioItems.id));

  const { tracks, ...rest } = g;
  return {
    ...rest,
    tracks: parseTracks(tracks),
    portfolio: items.map(mapPortfolioItem),
  };
}

export async function getAllInquiries() {
  await ensureDbSchema();
  return db.select().from(inquiries).orderBy(desc(inquiries.id));
}
