import debugLib from "debug";
import { eq } from "drizzle-orm";
import { businessAccountsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:business-accounts:update-basic-info");

type UpdateBusinessAccountBasicInfoInput = {
  businessAccountId: string;
  businessName: string;
  phone: string | null;
  website: string | null;
  menuLink: string | null;
};

async function updateBusinessAccountBasicInfo(input: UpdateBusinessAccountBasicInfoInput): Promise<void> {
  const { businessAccountId, businessName, phone, website, menuLink } = input;
  debug(`Updating basic info for business account: ${businessAccountId}`);

  const now = new Date().toISOString();

  await db
    .update(businessAccountsTable)
    .set({
      businessName,
      phone,
      website,
      menuLink,
      updatedAt: now
    })
    .where(eq(businessAccountsTable.id, businessAccountId))
    .run();

  debug(`Basic info updated for business account: ${businessAccountId}`);
}

export { updateBusinessAccountBasicInfo, type UpdateBusinessAccountBasicInfoInput };
