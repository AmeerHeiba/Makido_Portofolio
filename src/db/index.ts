import { createClient, type Client } from "@libsql/client";
import { drizzle, type LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  libsqlClient?: Client;
  drizzleDb?: LibSQLDatabase<typeof schema>;
  schemaReady?: Promise<void>;
};

export function isEphemeralVercelFallback(): boolean {
  return Boolean(process.env.VERCEL && !process.env.TURSO_DATABASE_URL);
}

export function getLibsqlClient(): Client {
  if (!globalForDb.libsqlClient) {
    const url =
      process.env.TURSO_DATABASE_URL ||
      (process.env.VERCEL ? "file:/tmp/makido.db" : "file:./local.db");
    const authToken = process.env.TURSO_AUTH_TOKEN || undefined;
    globalForDb.libsqlClient = createClient({
      url,
      authToken,
    });
  }
  return globalForDb.libsqlClient;
}

export function getDb(): LibSQLDatabase<typeof schema> {
  if (!globalForDb.drizzleDb) {
    globalForDb.drizzleDb = drizzle(getLibsqlClient(), { schema });
  }
  return globalForDb.drizzleDb;
}

export async function ensureDbSchema(): Promise<void> {
  if (!globalForDb.schemaReady) {
    globalForDb.schemaReady = (async () => {
      const client = getLibsqlClient();

      await client.execute(`
        CREATE TABLE IF NOT EXISTS industries (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          slug TEXT NOT NULL UNIQUE,
          name_en TEXT NOT NULL,
          name_ar TEXT NOT NULL,
          subtitle_en TEXT NOT NULL DEFAULT '',
          subtitle_ar TEXT NOT NULL DEFAULT '',
          cover_image_url TEXT NOT NULL,
          stat_value TEXT NOT NULL DEFAULT '+240%',
          stat_label_en TEXT NOT NULL DEFAULT 'Avg Growth',
          stat_label_ar TEXT NOT NULL DEFAULT 'متوسط النمو',
          display_order INTEGER NOT NULL DEFAULT 0,
          is_visible INTEGER NOT NULL DEFAULT 1,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await client.execute(`
        CREATE TABLE IF NOT EXISTS graduates (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          slug TEXT NOT NULL UNIQUE,
          name_en TEXT NOT NULL,
          name_ar TEXT NOT NULL,
          role_en TEXT NOT NULL DEFAULT 'Creative Specialist',
          role_ar TEXT NOT NULL DEFAULT 'متخصص إبداعي',
          bio_en TEXT NOT NULL,
          bio_ar TEXT NOT NULL,
          avatar_url TEXT NOT NULL,
          tracks TEXT NOT NULL,
          cohort TEXT NOT NULL DEFAULT '2026',
          instagram_url TEXT DEFAULT '',
          facebook_url TEXT DEFAULT '',
          behance_url TEXT DEFAULT '',
          whatsapp TEXT DEFAULT '',
          is_certified INTEGER NOT NULL DEFAULT 1,
          is_featured INTEGER NOT NULL DEFAULT 0,
          display_order INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await client.execute(`
        CREATE TABLE IF NOT EXISTS portfolio_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          graduate_id INTEGER REFERENCES graduates(id) ON DELETE SET NULL,
          industry_id INTEGER REFERENCES industries(id) ON DELETE SET NULL,
          owner_type TEXT NOT NULL DEFAULT 'agency',
          client_name TEXT DEFAULT '',
          type TEXT NOT NULL,
          title_en TEXT NOT NULL,
          title_ar TEXT NOT NULL,
          description_en TEXT DEFAULT '',
          description_ar TEXT DEFAULT '',
          thumbnail_url TEXT NOT NULL,
          media_url TEXT NOT NULL,
          media_resource_type TEXT NOT NULL DEFAULT 'image',
          platform TEXT NOT NULL DEFAULT 'cloudinary',
          metrics_json TEXT DEFAULT '[]',
          views_label TEXT DEFAULT '',
          display_order INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Safe in-place migration if portfolio_items came from v1 (NOT NULL graduate_id or missing industry_id)
      const portfolioInfo = await client.execute("PRAGMA table_info(portfolio_items)");
      const pCols = portfolioInfo.rows as unknown as Array<{
        name: string;
        notnull: number;
      }>;
      const gradCol = pCols.find((c) => c.name === "graduate_id");
      const hasIndustryCol = pCols.some((c) => c.name === "industry_id");

      if ((gradCol && Number(gradCol.notnull) === 1) || !hasIndustryCol) {
        await client.execute("PRAGMA foreign_keys = OFF");
        await client.execute(`
          CREATE TABLE portfolio_items_v2 (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            graduate_id INTEGER REFERENCES graduates(id) ON DELETE SET NULL,
            industry_id INTEGER REFERENCES industries(id) ON DELETE SET NULL,
            owner_type TEXT NOT NULL DEFAULT 'agency',
            client_name TEXT DEFAULT '',
            type TEXT NOT NULL,
            title_en TEXT NOT NULL,
            title_ar TEXT NOT NULL,
            description_en TEXT DEFAULT '',
            description_ar TEXT DEFAULT '',
            thumbnail_url TEXT NOT NULL,
            media_url TEXT NOT NULL,
            media_resource_type TEXT NOT NULL DEFAULT 'image',
            platform TEXT NOT NULL DEFAULT 'cloudinary',
            metrics_json TEXT DEFAULT '[]',
            views_label TEXT DEFAULT '',
            display_order INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
          )
        `);
        await client.execute(`
          INSERT INTO portfolio_items_v2 (
            id, graduate_id, industry_id, owner_type, client_name,
            type, title_en, title_ar, description_en, description_ar,
            thumbnail_url, media_url, media_resource_type, platform,
            metrics_json, views_label, display_order, created_at
          )
          SELECT
            id, graduate_id, NULL, 'graduate', '',
            type, title_en, title_ar, description_en, description_ar,
            thumbnail_url, media_url, media_resource_type, platform,
            metrics_json, views_label, display_order, created_at
          FROM portfolio_items
        `);
        await client.execute("DROP TABLE portfolio_items");
        await client.execute("ALTER TABLE portfolio_items_v2 RENAME TO portfolio_items");
        await client.execute("PRAGMA foreign_keys = ON");
      }

      await client.execute(`
        CREATE TABLE IF NOT EXISTS testimonials (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          audience TEXT NOT NULL DEFAULT 'client',
          format TEXT NOT NULL DEFAULT 'quote',
          author_name_en TEXT NOT NULL,
          author_name_ar TEXT NOT NULL,
          role_or_brand_en TEXT NOT NULL DEFAULT '',
          role_or_brand_ar TEXT NOT NULL DEFAULT '',
          quote_en TEXT DEFAULT '',
          quote_ar TEXT DEFAULT '',
          media_url TEXT DEFAULT '',
          thumbnail_url TEXT DEFAULT '',
          metric_badge TEXT DEFAULT '',
          rating INTEGER NOT NULL DEFAULT 5,
          industry_id INTEGER REFERENCES industries(id) ON DELETE SET NULL,
          track_key TEXT DEFAULT '',
          graduate_id INTEGER REFERENCES graduates(id) ON DELETE SET NULL,
          is_featured INTEGER NOT NULL DEFAULT 1,
          display_order INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await client.execute(`
        CREATE TABLE IF NOT EXISTS inquiries (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          kind TEXT NOT NULL,
          full_name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT DEFAULT '',
          track_or_service TEXT NOT NULL,
          business_industry TEXT DEFAULT '',
          graduate_id INTEGER,
          graduate_name TEXT DEFAULT '',
          notes TEXT DEFAULT '',
          status TEXT NOT NULL DEFAULT 'new',
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Safe migration for inquiries.business_industry
      const inqInfo = await client.execute("PRAGMA table_info(inquiries)");
      const hasBizCol = (inqInfo.rows as unknown as Array<{ name: string }>).some(
        (c) => c.name === "business_industry"
      );
      if (!hasBizCol) {
        await client.execute(
          "ALTER TABLE inquiries ADD COLUMN business_industry TEXT DEFAULT ''"
        );
      }

      // Ensure baseline v2 seed data exists on first boot (idempotent: only inserts when tables are empty)
      const { seedDatabaseIfEmpty } = await import("./seed-data");
      await seedDatabaseIfEmpty(getDb());
    })();
  }
  await globalForDb.schemaReady;
}

export const db = getDb();
