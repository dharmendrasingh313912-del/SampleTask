import debugLib from "debug";
import { desc, eq } from "drizzle-orm";
import { cache } from "react";
import { collectionItemsTable, collectionsTable, restaurantsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Collection } from "@/models/collections/collection";

const debug = debugLib("services:collections:find:by-id");

async function findCollectionById(collectionId: string): Promise<Collection | null> {
  debug(`Finding collection with ID ${collectionId}`);

  const result = await db
    .select({
      collection: collectionsTable,
      user: { firstName: usersTable.firstName, lastName: usersTable.lastName }
    })
    .from(collectionsTable)
    .innerJoin(usersTable, eq(collectionsTable.userId, usersTable.id))
    .where(eq(collectionsTable.id, collectionId))
    .get();

  if (!result) {
    debug(`No collection found with ID ${collectionId}`);
    return null;
  }

  const collection = { ...result.collection, user: result.user };

  const items = await db
    .select()
    .from(collectionItemsTable)
    .where(eq(collectionItemsTable.collectionId, collection.id))
    .orderBy(desc(collectionItemsTable.createdAt))
    .all();

  const firstItemRestaurantId = items[0]?.restaurantId;
  let firstItemImageUrl: string | null = null;

  if (firstItemRestaurantId) {
    const restaurant = await db
      .select({ photos: restaurantsTable.photos })
      .from(restaurantsTable)
      .where(eq(restaurantsTable.id, firstItemRestaurantId))
      .get();

    const photos = restaurant?.photos as { general?: string[] } | null;
    firstItemImageUrl = photos?.general?.[0] ?? null;
  }

  const collectionWithData: Collection = {
    ...collection,
    itemCount: items.length,
    firstItemImageUrl,
    items
  };

  debug(`Found collection ${collectionWithData.id}`);
  return collectionWithData;
}

findCollectionById.cached = cache(findCollectionById);

export { findCollectionById };
