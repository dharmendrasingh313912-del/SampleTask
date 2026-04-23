import debugLib from "debug";
import { eq } from "drizzle-orm";
import { collectionsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:collections:delete");

async function deleteCollection(collectionId: string): Promise<void> {
  debug(`Deleting collection: ${JSON.stringify({ collectionId })}`);

  await db.delete(collectionsTable).where(eq(collectionsTable.id, collectionId)).run();

  debug(`Collection deleted: ${JSON.stringify({ collectionId })}`);
}

export { deleteCollection };
