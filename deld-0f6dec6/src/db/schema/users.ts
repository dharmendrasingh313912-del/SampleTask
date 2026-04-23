import { index, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable(
  "users",
  {
    id: text().primaryKey(),
    username: text().notNull(),
    email: text().notNull(),
    password: text().notNull(),
    firstName: text("firstName").notNull(),
    lastName: text("lastName").notNull(),
    avatar: text().notNull(),
    location: text({ mode: "json" }).notNull().$type<{
      city: string;
      state: string;
    }>(),
    preferences: text({ mode: "json" }).notNull().$type<{
      cuisines: string[];
      dietaryRestrictions: string[];
      priceRange: Array<"$" | "$$" | "$$$" | "$$$$">;
    }>(),
    averageRating: real("averageRating").notNull(),
    createdAt: text("createdAt").notNull(),
    updatedAt: text("updatedAt").notNull()
  },
  (table) => [index("idx_users_email").on(table.email), index("idx_users_username").on(table.username)]
);
