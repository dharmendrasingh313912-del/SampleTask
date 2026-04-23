import { sql } from "drizzle-orm";
import { index, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const businessAccountsTable = sqliteTable(
  "businessAccounts",
  {
    id: text().primaryKey(),
    businessName: text("business_name").notNull(),
    businessEmail: text("business_email").notNull(),
    categories: text({ mode: "json" }).notNull().$type<string[]>(),
    address: text({ mode: "json" }).$type<{
      address?: string;
      aptSuiteOther?: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    } | null>(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    accountEmail: text("account_email").notNull(),
    password: text().notNull(),
    phone: text(),
    website: text(),
    menuLink: text("menu_link"),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (table) => [
    index("idx_business_accounts_business_email").on(table.businessEmail),
    index("idx_business_accounts_account_email").on(table.accountEmail)
  ]
);
