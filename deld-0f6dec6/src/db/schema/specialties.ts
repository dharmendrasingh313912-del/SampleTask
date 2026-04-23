import { sql } from "drizzle-orm";
import { index, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const specialtiesTable = sqliteTable(
  "specialties",
  {
    id: text().primaryKey(),
    businessAccountId: text("business_account_id").notNull(),
    description: text().notNull(),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (table) => [index("idx_specialties_business_account_id").on(table.businessAccountId)]
);
