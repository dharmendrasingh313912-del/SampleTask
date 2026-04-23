import { sql } from "drizzle-orm";
import { index, sqliteTable, text } from "drizzle-orm/sqlite-core";

type TimeRange = {
  openTime: string;
  closeTime: string;
};

type DayHours = {
  isOpen: boolean;
  is24Hours: boolean;
  timeRanges: TimeRange[];
};

type BusinessHoursData = {
  Monday: DayHours;
  Tuesday: DayHours;
  Wednesday: DayHours;
  Thursday: DayHours;
  Friday: DayHours;
  Saturday: DayHours;
  Sunday: DayHours;
};

export const businessHoursTable = sqliteTable(
  "business_hours",
  {
    id: text().primaryKey(),
    businessAccountId: text("business_account_id").notNull(),
    hours: text({ mode: "json" }).notNull().$type<BusinessHoursData>(),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (table) => [index("idx_business_hours_business_account_id").on(table.businessAccountId)]
);
