import debugLib from "debug";
import { eq } from "drizzle-orm";
import { businessHoursTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessHoursData } from "@/models/business-hours/business-hours";

const debug = debugLib("services:business-hours:update");

type UpdateBusinessHoursInput = {
  businessAccountId: string;
  hours: BusinessHoursData;
};

async function updateBusinessHours(input: UpdateBusinessHoursInput): Promise<void> {
  const { businessAccountId, hours } = input;
  debug(`Updating business hours for business account: ${businessAccountId}`);

  const now = new Date().toISOString();

  await db
    .update(businessHoursTable)
    .set({
      hours,
      updatedAt: now
    })
    .where(eq(businessHoursTable.businessAccountId, businessAccountId))
    .run();

  debug(`Business hours updated for business account: ${businessAccountId}`);
}

export { updateBusinessHours, type UpdateBusinessHoursInput };
