import debugLib from "debug";
import { and, eq, inArray } from "drizzle-orm";
import { collectionItemsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:collections:items:remove");

type RemoveItemsFromCollectionInput = {
  collectionId: string;
  restaurantIds: string[];
};

async function removeItemsFromCollection(input: RemoveItemsFromCollectionInput): Promise<void> {
  const { collectionId, restaurantIds } = input;
  debug(`Removing items from collection: ${JSON.stringify({ collectionId, restaurantIds })}`);

  if (restaurantIds.length === 0) {
    return;
  }

  await db
    .delete(collectionItemsTable)
    .where(
      and(
        eq(collectionItemsTable.collectionId, collectionId),
        inArray(collectionItemsTable.restaurantId, restaurantIds)
      )
    )
    .run();

  debug(`Items removed from collection: ${JSON.stringify({ collectionId, count: restaurantIds.length })}`);
}

export { removeItemsFromCollection, type RemoveItemsFromCollectionInput };
