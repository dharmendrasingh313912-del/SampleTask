import debugLib from "debug";
import { sql } from "drizzle-orm";
import { readdir, readFile } from "fs/promises";
import { join } from "path";
import * as schema from "./schema";
import { type Db, db } from "./setup-db";

const debug = debugLib("db:seed");

export async function seedDb(db: Db): Promise<void> {
  const seedDir = join(process.cwd(), "src", "db", "seed");

  try {
    const files = await readdir(seedDir);
    const jsonFiles = files.filter((file) => file.endsWith(".json"));

    for (const file of jsonFiles) {
      // Remove numeric prefix and .json extension (e.g., "01-users.json" -> "users")
      const tableName = file.replace(/^\d+-/, "").replace(".json", "");
      const filePath = join(seedDir, file);
      const fileContent = await readFile(filePath, "utf-8");
      const data = JSON.parse(fileContent);

      // Get the data array from the JSON (assumes structure like { "restaurants": [...] })
      const records = data[tableName];

      if (!records || !Array.isArray(records)) {
        throw new Error(`Expected array at key "${tableName}" in ${file}, got ${typeof records}`);
      }

      // Get the table from schema
      const tableKey = `${tableName}Table`;
      const table = (schema as Record<string, unknown>)[tableKey];

      if (!table) {
        throw new Error(`Table "${tableKey}" not found in schema for seed file ${file}`);
      }

      // Check if table already has data
      const result = await db.all<{ count: number }>(sql`SELECT COUNT(*) as count FROM ${sql.raw(tableName)}`);
      const count = result[0]?.count ?? 0;

      if (count > 0) {
        continue;
      }

      // Insert records in batches to avoid SQLite variable limit (999 params max)
      const BATCH_SIZE = 100;
      debug(`Starting to seed ${records.length} records into ${tableName} table with batch size ${BATCH_SIZE}`);

      for (let i = 0; i < records.length; i += BATCH_SIZE) {
        const batch = records.slice(i, i + BATCH_SIZE);
        debug(
          `Inserting batch ${Math.floor(i / BATCH_SIZE) + 1}: records ${i} to ${i + batch.length - 1} (${batch.length} records)`
        );
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          await db.insert(table as any).values(batch);
          debug(`Batch ${Math.floor(i / BATCH_SIZE) + 1} inserted successfully`);
        } catch (batchError) {
          console.error(`Failed to insert batch ${Math.floor(i / BATCH_SIZE) + 1} for ${tableName}`);
          console.error(`Batch size: ${batch.length}, First record ID: ${batch[0]?.id}`);
          console.error(`Full error:`, batchError);
          throw batchError;
        }
      }
      console.log(`Seeded ${records.length} records into ${tableName} table`);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    // Truncate error message if too long to avoid logging massive data
    const truncatedMessage = errorMessage.length > 500 ? `${errorMessage.slice(0, 500)}... (truncated)` : errorMessage;
    throw new Error(`Error seeding database:\n${truncatedMessage}`);
  }
}

void seedDb(db);
