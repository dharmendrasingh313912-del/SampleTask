import { eq } from "drizzle-orm";
import { businessPhotosTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessPhotos } from "@/models/business-photos/business-photos";

async function getBusinessPhotosByBusinessAccountId(businessAccountId: string): Promise<BusinessPhotos | null> {
  const result = await db
    .select()
    .from(businessPhotosTable)
    .where(eq(businessPhotosTable.businessAccountId, businessAccountId))
    .get();

  return result ?? null;
}

export { getBusinessPhotosByBusinessAccountId };
