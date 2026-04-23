import debugLib from "debug";
import { v4 as uuidv4 } from "uuid";
import { specialtiesTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Specialty } from "@/models/specialties/specialty";

const debug = debugLib("services:specialties:create");

type CreateSpecialtyInput = {
  businessAccountId: string;
  description: string;
};

async function createSpecialty(input: CreateSpecialtyInput): Promise<Specialty> {
  const { businessAccountId, description } = input;
  debug(`Creating specialty for business account: ${businessAccountId}`);

  const now = new Date().toISOString();
  const specialtyId = uuidv4();

  const newSpecialty: Specialty = {
    id: specialtyId,
    businessAccountId,
    description,
    createdAt: now,
    updatedAt: now
  };

  await db.insert(specialtiesTable).values(newSpecialty).run();
  debug(`Specialty created: ${JSON.stringify({ specialtyId })}`);

  return newSpecialty;
}

export { createSpecialty, type CreateSpecialtyInput };
