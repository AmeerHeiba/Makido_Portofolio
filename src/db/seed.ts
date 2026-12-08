try {
  // Node 20.12+ native .env loader (zero external dependency)
  (process as unknown as { loadEnvFile?: () => void }).loadEnvFile?.();
} catch {
  // .env optional
}
import { db, ensureDbSchema } from "./index";
import { seedDatabaseIfEmpty } from "./seed-data";

async function seed() {
  await ensureDbSchema();

  const seeded = await seedDatabaseIfEmpty(db);
  if (!seeded) {
    console.log("Database already seeded — skipping.");
    return;
  }

  console.log("Seed completed successfully!");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
