import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { v4 as uuidv4 } from "uuid";
import { businessPhotosTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessPhotos } from "@/models/business-photos/business-photos";

type CreateBusinessPhotosInput = {
  businessAccountId: string;
  photos: File[];
};

async function createBusinessPhotos(input: CreateBusinessPhotosInput): Promise<BusinessPhotos> {
  const { businessAccountId, photos } = input;
  const now = new Date().toISOString();
  const businessPhotosId = uuidv4();

  const photoUrls: string[] = [];

  if (photos.length > 0) {
    const businessPhotosDir = join(process.cwd(), "public", "images", "business-accounts", businessAccountId);

    try {
      await mkdir(businessPhotosDir, { recursive: true });
    } catch (mkdirError) {
      console.error("Error creating business photos directory:", mkdirError);
      throw mkdirError;
    }

    const timestamp = Date.now();
    for (let i = 0; i < photos.length; i++) {
      const photo = photos[i]!;
      const fileExtension = photo.name.split(".").pop() || "jpg";
      const fileName = `photo_${i + 1}_${timestamp}.${fileExtension}`;
      const filePath = join(businessPhotosDir, fileName);

      try {
        const arrayBuffer = await photo.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        await writeFile(filePath, buffer);
      } catch (writeError) {
        console.error(`Failed to write file ${fileName}:`, writeError);
        throw writeError;
      }

      const photoUrl = `/images/business-accounts/${businessAccountId}/${fileName}`;
      photoUrls.push(photoUrl);
    }
  }

  const newBusinessPhotos: BusinessPhotos = {
    id: businessPhotosId,
    businessAccountId,
    photos: photoUrls,
    createdAt: now,
    updatedAt: now
  };

  try {
    await db.insert(businessPhotosTable).values(newBusinessPhotos).run();
  } catch (error) {
    console.error("Error inserting business photos:", error);
    console.error("Data being inserted:", newBusinessPhotos);
    throw error;
  }

  return newBusinessPhotos;
}

export { createBusinessPhotos, type CreateBusinessPhotosInput };
