import debugLib from "debug";
import { eq } from "drizzle-orm";
import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { reviewsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:reviews:edit");

type EditReviewInput = {
  reviewId: string;
  rating: number;
  reviewText: string;
  existingPhotos: string[];
  photos: File[];
};

async function editReview(input: EditReviewInput): Promise<void> {
  const { reviewId, rating, reviewText, existingPhotos, photos } = input;
  debug(
    `Editing review: ${JSON.stringify({ reviewId, rating, existingPhotosCount: existingPhotos.length, newPhotosCount: photos.length })}`
  );

  const now = new Date().toISOString();

  const photoUrls: string[] = [...existingPhotos];

  if (photos.length > 0) {
    const reviewPhotosDir = join(process.cwd(), "public", "images", "reviews", reviewId);
    await mkdir(reviewPhotosDir, { recursive: true });

    for (let i = 0; i < photos.length; i++) {
      const photo = photos[i]!;
      const fileExtension = photo.name.split(".").pop() || "jpg";
      const timestamp = Date.now();
      const fileName = `photo_${timestamp}_${i}.${fileExtension}`;
      const filePath = join(reviewPhotosDir, fileName);

      const arrayBuffer = await photo.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      await writeFile(filePath, buffer);

      const photoUrl = `/images/reviews/${reviewId}/${fileName}`;
      photoUrls.push(photoUrl);
    }
  }

  const updatedReview = {
    rating,
    title: reviewText.split(".")[0]?.slice(0, 100) || "Review",
    text: reviewText,
    photos: photoUrls,
    updatedAt: now
  };

  await db.update(reviewsTable).set(updatedReview).where(eq(reviewsTable.id, reviewId)).run();
  debug(`Review updated: ${JSON.stringify({ reviewId, photosCount: photoUrls.length })}`);
}

export { editReview, type EditReviewInput };
