import debugLib from "debug";
import { eq } from "drizzle-orm";
import { businessAccountsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:business-accounts:update-categories");

type UpdateBusinessAccountCategoriesInput = {
  businessAccountId: string;
  categories: string[];
};

async function updateBusinessAccountCategories(input: UpdateBusinessAccountCategoriesInput): Promise<void> {
  const { businessAccountId, categories } = input;
  debug(`Updating categories for business account: ${businessAccountId}`);

  const now = new Date().toISOString();

  await db
    .update(businessAccountsTable)
    .set({
      categories,
      updatedAt: now
    })
    .where(eq(businessAccountsTable.id, businessAccountId))
    .run();

  debug(`Categories updated for business account: ${businessAccountId}`);
}

export { updateBusinessAccountCategories, type UpdateBusinessAccountCategoriesInput };
