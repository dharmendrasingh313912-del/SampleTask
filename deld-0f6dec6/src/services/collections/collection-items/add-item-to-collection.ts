import debugLib from "debug";
import { and, eq, inArray } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
import { collectionItemsTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { CollectionItem } from "@/models/collections/collection-item";

const debug = debugLib("services:collections:items:add");

type AddItemsToCollectionInput = {
  collectionId: string;
  restaurantIds: string[];
};

async function addItemsToCollection(input: AddItemsToCollectionInput): Promise<CollectionItem[]> {
  const { collectionId, restaurantIds } = input;
  debug(`Adding items to collection: ${JSON.stringify({ collectionId, restaurantIds })}`);

  if (restaurantIds.length === 0) {
    return [];
  }

  const existingItems = await db
    .select()
    .from(collectionItemsTable)
    .where(
      and(
        eq(collectionItemsTable.collectionId, collectionId),
        inArray(collectionItemsTable.restaurantId, restaurantIds)
      )
    )
    .all();

  const existingRestaurantIds = new Set(existingItems.map((item) => item.restaurantId));
  const newRestaurantIds = restaurantIds.filter((id) => !existingRestaurantIds.has(id));

  if (newRestaurantIds.length === 0) {
    debug(`All items already in collection: ${JSON.stringify({ collectionId, restaurantIds })}`);
    return [];
  }

  const now = new Date().toISOString();
  const newItems: CollectionItem[] = newRestaurantIds.map((restaurantId) => ({
    id: uuidv4(),
    collectionId,
    restaurantId,
    createdAt: now
  }));

  await db.insert(collectionItemsTable).values(newItems).run();
  debug(`Items added to collection: ${JSON.stringify({ count: newItems.length })}`);

  return newItems;
}

export { addItemsToCollection, type AddItemsToCollectionInput };
