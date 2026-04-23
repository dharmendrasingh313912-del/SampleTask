import debugLib from "debug";
import { desc, eq, inArray } from "drizzle-orm";
import { cache } from "react";
import { collectionItemsTable, collectionsTable, restaurantsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Collection } from "@/models/collections/collection";
import type { CollectionItem } from "@/models/collections/collection-item";

const debug = debugLib("services:collections:search:by-user");

async function searchUserCollections(userId: string): Promise<Collection[]> {
  debug(`Searching collections for user ${userId}`);

  // Fetch all collections for user
  const collectionsWithUser = await db
    .select({
      collections: collectionsTable,
      user: { firstName: usersTable.firstName, lastName: usersTable.lastName }
    })
    .from(collectionsTable)
    .innerJoin(usersTable, eq(collectionsTable.userId, usersTable.id))
    .where(eq(collectionsTable.userId, userId))
    .all();

  const collections = collectionsWithUser.map((row) => ({ ...row.collections, user: row.user }));

  if (collections.length === 0) {
    debug(`No collections found for user ${userId}`);
    return [];
  }

  const collectionIds = collections.map((c) => c.id);

  const allItems = await db
    .select()
    .from(collectionItemsTable)
    .where(inArray(collectionItemsTable.collectionId, collectionIds))
    .orderBy(desc(collectionItemsTable.createdAt))
    .all();

  const itemsByCollection = allItems.reduce((map, item) => {
    if (!map.has(item.collectionId)) {
      map.set(item.collectionId, []);
    }
    map.get(item.collectionId)!.push(item);
    return map;
  }, new Map<string, CollectionItem[]>());

  const firstRestaurantIds = [
    ...new Set(
      collections
        .map((collection) => itemsByCollection.get(collection.id)?.[0]?.restaurantId)
        .filter((id): id is string => typeof id === "string")
    )
  ];

  const restaurantPhotosMap = new Map<string, string | null>();

  if (firstRestaurantIds.length > 0) {
    const restaurants = await db
      .select({ id: restaurantsTable.id, photos: restaurantsTable.photos })
      .from(restaurantsTable)
      .where(inArray(restaurantsTable.id, firstRestaurantIds))
      .all();

    restaurants.forEach((restaurant) => {
      const photos = restaurant.photos as { general?: string[] } | null;
      const firstImageUrl = photos?.general?.[0] ?? null;
      restaurantPhotosMap.set(restaurant.id, firstImageUrl);
    });
  }

  const collectionsWithData = collections.map((collection) => {
    const items = itemsByCollection.get(collection.id) || [];
    const firstItemRestaurantId = items[0]?.restaurantId;
    const firstItemImageUrl = firstItemRestaurantId ? (restaurantPhotosMap.get(firstItemRestaurantId) ?? null) : null;

    return {
      ...collection,
      itemCount: items.length,
      firstItemImageUrl,
      items
    };
  });

  debug(`Found ${collectionsWithData.length} collections for user ${userId}`);
  return collectionsWithData;
}

searchUserCollections.cached = cache(searchUserCollections);

export { searchUserCollections };
