import { eq } from "drizzle-orm";
import { mkdir, readdir, unlink, writeFile } from "fs/promises";
import { join } from "path";
import { businessPhotosTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { BusinessPhotos } from "@/models/business-photos/business-photos";

type UpdateBusinessPhotosInput = {
  businessAccountId: string;
  photos: File[];
};

async function updateBusinessPhotos(input: UpdateBusinessPhotosInput): Promise<BusinessPhotos> {
  const { businessAccountId, photos } = input;
  const now = new Date().toISOString();

  const businessPhotosDir = join(process.cwd(), "public", "images", "business-accounts", businessAccountId);

  const photoUrls: string[] = [];

  /**
   * Photo update strategy:
   *
   * 1. Read all existing files from disk BEFORE deletion
   * 2. Delete ALL existing files
   * 3. Process incoming photos:
   *    - If filename matches old file → it's an existing photo to keep (re-save with same name)
   *    - If filename doesn't match → it's a new photo (save with generated name)
   *
   * This approach ensures:
   * - Photos not in request are permanently deleted
   * - Photos in request are saved (either kept with original name or added with new name)
   * - Photo order is preserved based on request order
   */

  // Step 1: Get existing files on disk before clearing
  const existingFilesOnDisk = new Set<string>();
  try {
    const files = await readdir(businessPhotosDir);
    for (const file of files) {
      existingFilesOnDisk.add(file);
    }
  } catch (error) {
    const err = error as NodeJS.ErrnoException;
    if (err.code !== "ENOENT") {
      console.error("Error reading business photos directory:", error);
    }
    // If directory doesn't exist, that's fine - we'll create it later
  }

  // Step 2: Delete ALL existing files
  for (const file of existingFilesOnDisk) {
    const filePath = join(businessPhotosDir, file);
    try {
      await unlink(filePath);
    } catch (error) {
      console.error(`Failed to delete file ${file}:`, error);
      // Continue deleting other files even if one fails
    }
  }

  // Step 3: Save all incoming photos
  if (photos.length > 0) {
    await mkdir(businessPhotosDir, { recursive: true });

    const timestamp = Date.now();
    let newFileIndex = 1;

    for (const photo of photos) {
      if (!(photo instanceof File)) {
        console.error("Invalid photo object - expected File instance");
        continue;
      }

      // Determine if this is an existing photo (by checking if filename existed on disk)
      const isExistingPhoto = existingFilesOnDisk.has(photo.name);

      let fileName: string;
      if (isExistingPhoto) {
        // Existing photo - keep original filename to preserve order and identity
        fileName = photo.name;
      } else {
        // New photo - generate new filename with timestamp
        const fileExtension = photo.name.split(".").pop() || "jpg";
        fileName = `photo_${newFileIndex}_${timestamp}.${fileExtension}`;
        newFileIndex++;
      }

      const filePath = join(businessPhotosDir, fileName);

      const arrayBuffer = await photo.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      await writeFile(filePath, buffer);

      const photoUrl = `/images/business-accounts/${businessAccountId}/${fileName}`;
      photoUrls.push(photoUrl);
    }
  }

  await db
    .update(businessPhotosTable)
    .set({
      photos: photoUrls,
      updatedAt: now
    })
    .where(eq(businessPhotosTable.businessAccountId, businessAccountId))
    .run();

  const updatedBusinessPhotos = await db
    .select()
    .from(businessPhotosTable)
    .where(eq(businessPhotosTable.businessAccountId, businessAccountId))
    .get();

  if (!updatedBusinessPhotos) {
    throw new Error(`Business photos not found after update for business account: ${businessAccountId}`);
  }

  return updatedBusinessPhotos;
}

export { updateBusinessPhotos, type UpdateBusinessPhotosInput };
