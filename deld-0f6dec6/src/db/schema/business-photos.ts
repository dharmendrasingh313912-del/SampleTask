import { sql } from "drizzle-orm";
import { index, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const businessPhotosTable = sqliteTable(
  "business_photos",
  {
    id: text().primaryKey(),
    businessAccountId: text("business_account_id").notNull(),
    photos: text({ mode: "json" }).notNull().$type<string[]>(),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (table) => [index("idx_business_photos_business_account_id").on(table.businessAccountId)]
);
