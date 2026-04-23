import debugLib from "debug";
import { v4 as uuidv4 } from "uuid";
import { businessHoursTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessHours, BusinessHoursData } from "@/models/business-hours/business-hours";

const debug = debugLib("services:business-hours:create");

type CreateBusinessHoursInput = {
  businessAccountId: string;
  hours: BusinessHoursData;
};

async function createBusinessHours(input: CreateBusinessHoursInput): Promise<BusinessHours> {
  const { businessAccountId, hours } = input;
  debug(`Creating business hours for business account: ${businessAccountId}`);

  const now = new Date().toISOString();
  const businessHoursId = uuidv4();

  const newBusinessHours: BusinessHours = {
    id: businessHoursId,
    businessAccountId,
    hours,
    createdAt: now,
    updatedAt: now
  };

  await db.insert(businessHoursTable).values(newBusinessHours).run();
  debug(`Business hours created: ${JSON.stringify({ businessHoursId })}`);

  return newBusinessHours;
}

export { createBusinessHours, type CreateBusinessHoursInput };
