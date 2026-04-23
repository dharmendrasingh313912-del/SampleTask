import debugLib from "debug";
import { eq } from "drizzle-orm";
import { reviewsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:reviews:delete");

async function deleteReview(reviewId: string): Promise<void> {
  debug(`Deleting review: ${reviewId}`);

  await db.delete(reviewsTable).where(eq(reviewsTable.id, reviewId)).run();

  debug(`Review deleted: ${reviewId}`);
}

export { deleteReview };
