import debugLib from "debug";
import { and, eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
import { collectionsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:collections:create");

type CreateCollectionInput = {
  userId: string;
  name: string;
};

async function createCollection(input: CreateCollectionInput): Promise<string | null> {
  const { userId, name } = input;
  debug(`Creating collection: ${JSON.stringify({ userId, name })}`);

  const existingCollection = await db
    .select()
    .from(collectionsTable)
    .where(and(eq(collectionsTable.userId, userId), eq(collectionsTable.name, name)))
    .get();

  if (existingCollection) {
    debug(`Collection already exists: ${JSON.stringify({ userId, name })}`);
    return null;
  }

  const collectionId = uuidv4();
  const now = new Date().toISOString();

  const newCollection = {
    id: collectionId,
    userId,
    name,
    itemCount: 0,
    createdAt: now,
    updatedAt: now
  };

  await db.insert(collectionsTable).values(newCollection).run();
  debug(`Collection created: ${JSON.stringify({ collectionId })}`);

  return collectionId;
}

export { createCollection, type CreateCollectionInput };
