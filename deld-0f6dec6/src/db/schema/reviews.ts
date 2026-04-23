import { desc } from "drizzle-orm";
import { index, int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { restaurantsTable } from "./restaurants";
import { usersTable } from "./users";

export const reviewsTable = sqliteTable(
  "reviews",
  {
    id: text().primaryKey(),
    restaurantId: text("restaurantId")
      .notNull()
      .references(() => restaurantsTable.id),
    userId: text("userId")
      .notNull()
      .references(() => usersTable.id),
    username: text().notNull(),
    rating: int().notNull(),
    title: text().notNull(),
    text: text().notNull(),
    date: text().notNull(),
    helpful: int().notNull(),
    photos: text({ mode: "json" }).notNull().$type<string[]>(),
    tags: text({ mode: "json" }).notNull().$type<string[]>(),
    dishTags: text({ mode: "json" }).notNull().$type<
      Array<{
        dishName: string;
        rating: number;
        tags: string[];
      }>
    >(),
    visitType: text("visitType").notNull().$type<"dine-in" | "takeout" | "delivery">(),
    partySize: int("partySize").notNull(),
    occasion: text(),
    createdAt: text("createdAt").notNull(),
    updatedAt: text("updatedAt").notNull()
  },
  (table) => [
    index("idx_reviews_restaurantId").on(table.restaurantId),
    index("idx_reviews_userId").on(table.userId),
    index("idx_reviews_rating").on(desc(table.rating)),
    index("idx_reviews_date").on(desc(table.date)),
    index("idx_reviews_helpful").on(desc(table.helpful))
  ]
);
