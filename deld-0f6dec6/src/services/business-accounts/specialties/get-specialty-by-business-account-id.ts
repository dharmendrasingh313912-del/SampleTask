import debugLib from "debug";
import { eq } from "drizzle-orm";
import { specialtiesTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Specialty } from "@/models/specialties/specialty";

const debug = debugLib("services:specialties:get-by-business-account-id");

async function getSpecialtyByBusinessAccountId(businessAccountId: string): Promise<Specialty | null> {
  debug(`Getting specialty for business account: ${businessAccountId}`);

  const specialty = await db
    .select()
    .from(specialtiesTable)
    .where(eq(specialtiesTable.businessAccountId, businessAccountId))
    .get();

  if (!specialty) {
    debug(`Specialty not found for business account: ${businessAccountId}`);
    return null;
  }

  debug(`Specialty found: ${specialty.id}`);
  return specialty;
}

export { getSpecialtyByBusinessAccountId };
