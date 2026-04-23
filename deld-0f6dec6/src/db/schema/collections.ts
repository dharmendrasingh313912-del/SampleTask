import { index, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import { restaurantsTable } from "./restaurants";
import { usersTable } from "./users";

export const collectionsTable = sqliteTable(
  "collections",
  {
    id: text().primaryKey(),
    userId: text("userId")
      .notNull()
      .references(() => usersTable.id),
    name: text().notNull(),
    createdAt: text("createdAt").notNull(),
    updatedAt: text("updatedAt").notNull()
  },
  (table) => [
    index("idx_collections_userId").on(table.userId),
    uniqueIndex("idx_collections_userId_name").on(table.userId, table.name)
  ]
);

export const collectionItemsTable = sqliteTable(
  "collection_items",
  {
    id: text().primaryKey(),
    collectionId: text("collectionId")
      .notNull()
      .references(() => collectionsTable.id, { onDelete: "cascade" }),
    restaurantId: text("restaurantId")
      .notNull()
      .references(() => restaurantsTable.id),
    createdAt: text("createdAt").notNull()
  },
  (table) => [
    index("idx_collection_items_collectionId").on(table.collectionId),
    index("idx_collection_items_restaurantId").on(table.restaurantId),
    uniqueIndex("idx_collection_items_collectionId_restaurantId").on(table.collectionId, table.restaurantId)
  ]
);
