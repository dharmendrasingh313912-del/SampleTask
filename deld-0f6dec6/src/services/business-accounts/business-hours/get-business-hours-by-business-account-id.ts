import debugLib from "debug";
import { eq } from "drizzle-orm";
import { businessHoursTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessHours } from "@/models/business-hours/business-hours";

const debug = debugLib("services:business-hours:get-by-business-account-id");

async function getBusinessHoursByBusinessAccountId(businessAccountId: string): Promise<BusinessHours | null> {
  debug(`Getting business hours for business account: ${businessAccountId}`);

  const businessHours = await db
    .select()
    .from(businessHoursTable)
    .where(eq(businessHoursTable.businessAccountId, businessAccountId))
    .get();

  if (!businessHours) {
    debug(`Business hours not found for business account: ${businessAccountId}`);
    return null;
  }

  debug(`Business hours found: ${businessHours.id}`);
  return businessHours;
}

export { getBusinessHoursByBusinessAccountId };
