import debugLib from "debug";
import { eq } from "drizzle-orm";
import { collectionsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:collections:rename");

type RenameCollectionInput = {
  collectionId: string;
  newName: string;
};

async function renameCollection(input: RenameCollectionInput): Promise<void> {
  const { collectionId, newName } = input;
  debug(`Renaming collection: ${JSON.stringify({ collectionId, newName })}`);

  const now = new Date().toISOString();

  await db
    .update(collectionsTable)
    .set({
      name: newName,
      updatedAt: now
    })
    .where(eq(collectionsTable.id, collectionId))
    .run();

  debug(`Collection renamed: ${JSON.stringify({ collectionId, newName })}`);
}

export { renameCollection, type RenameCollectionInput };
