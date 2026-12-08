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
          graduate_id INTEGER NOT NULL REFERENCES graduates(id) ON DELETE CASCADE,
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
        CREATE TABLE IF NOT EXISTS inquiries (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          kind TEXT NOT NULL,
          full_name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT DEFAULT '',
          track_or_service TEXT NOT NULL,
          graduate_id INTEGER,
          graduate_name TEXT DEFAULT '',
          notes TEXT DEFAULT '',
          status TEXT NOT NULL DEFAULT 'new',
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      if (isEphemeralVercelFallback()) {
        const { seedDatabaseIfEmpty } = await import("./seed-data");
        await seedDatabaseIfEmpty(getDb());
      }
    })();
  }
  await globalForDb.schemaReady;
}

export const db = getDb();
