import debugLib from "debug";
import { eq } from "drizzle-orm";
import { specialtiesTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:specialties:update");

type UpdateSpecialtyInput = {
  businessAccountId: string;
  description: string;
};

async function updateSpecialty(input: UpdateSpecialtyInput): Promise<void> {
  const { businessAccountId, description } = input;
  debug(`Updating specialty for business account: ${businessAccountId}`);

  const now = new Date().toISOString();

  await db
    .update(specialtiesTable)
    .set({
      description,
      updatedAt: now
    })
    .where(eq(specialtiesTable.businessAccountId, businessAccountId))
    .run();

  debug(`Specialty updated for business account: ${businessAccountId}`);
}

export { updateSpecialty, type UpdateSpecialtyInput };
