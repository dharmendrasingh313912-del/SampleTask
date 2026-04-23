import debugLib from "debug";
import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { v4 as uuidv4 } from "uuid";
import { reviewsTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { User } from "@/models/users/user";

const debug = debugLib("services:reviews:create");

type CreateReviewInput = {
  restaurantId: string;
  rating: number;
  reviewText: string;
  photos: File[];
  user: User;
};

async function createReview(input: CreateReviewInput): Promise<string> {
  const { restaurantId, rating, reviewText, photos, user } = input;
  debug(`Creating review: ${JSON.stringify({ restaurantId, userId: user.id, rating, photosCount: photos.length })}`);

  const reviewId = uuidv4();
  const now = new Date().toISOString();

  const photoUrls: string[] = [];

  if (photos.length > 0) {
    const reviewPhotosDir = join(process.cwd(), "public", "images", "reviews", reviewId);
    await mkdir(reviewPhotosDir, { recursive: true });

    for (let i = 0; i < photos.length; i++) {
      const photo = photos[i]!;
      const fileExtension = photo.name.split(".").pop() || "jpg";
      const fileName = `photo_${i + 1}.${fileExtension}`;
      const filePath = join(reviewPhotosDir, fileName);

      const arrayBuffer = await photo.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      await writeFile(filePath, buffer);

      const photoUrl = `/images/reviews/${reviewId}/${fileName}`;
      photoUrls.push(photoUrl);
    }
  }

  const newReview = {
    id: reviewId,
    restaurantId,
    userId: user.id,
    username: user.username,
    rating,
    title: reviewText.split(".")[0]?.slice(0, 100) || "Review",
    text: reviewText,
    date: now,
    helpful: 0,
    photos: photoUrls,
    tags: [],
    dishTags: [],
    visitType: "dine-in" as const,
    partySize: 1,
    occasion: null,
    createdAt: now,
    updatedAt: now
  };

  await db.insert(reviewsTable).values(newReview).run();
  debug(`Review created: ${JSON.stringify({ reviewId, photosCount: photoUrls.length })}`);

  return reviewId;
}

export { createReview, type CreateReviewInput };
