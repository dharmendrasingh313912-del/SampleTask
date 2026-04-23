import debugLib from "debug";
import { count, eq } from "drizzle-orm";
import { cache } from "react";
import { reviewsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Review } from "@/models/reviews/review";

const debug = debugLib("services:reviews:find:by-id-lookup");

async function findReviewById(reviewId: string): Promise<Review | null> {
  debug(`Finding review with ID ${reviewId}`);

  const result = await db
    .select({
      review: reviewsTable,
      user: usersTable
    })
    .from(reviewsTable)
    .innerJoin(usersTable, eq(reviewsTable.userId, usersTable.id))
    .where(eq(reviewsTable.id, reviewId))
    .get();

  if (result) {
    debug(`Found review ${result.review.id}`);

    const userReviewCountResult = await db
      .select({ count: count() })
      .from(reviewsTable)
      .where(eq(reviewsTable.userId, result.user.id))
      .get();

    const userReviewCount = userReviewCountResult?.count ?? 0;

    return {
      id: result.review.id,
      restaurantId: result.review.restaurantId,
      user: {
        id: result.user.id,
        username: result.user.username,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
        avatar: result.user.avatar,
        location: result.user.location,
        reviewCount: userReviewCount
      },
      rating: result.review.rating,
      title: result.review.title,
      text: result.review.text,
      date: result.review.date,
      helpful: result.review.helpful,
      photos: result.review.photos,
      tags: result.review.tags,
      dishTags: result.review.dishTags,
      visitType: result.review.visitType,
      partySize: result.review.partySize,
      occasion: result.review.occasion,
      createdAt: result.review.createdAt,
      updatedAt: result.review.updatedAt
    };
  } else {
    debug(`No review found with ID ${reviewId}`);
    return null;
  }
}

findReviewById.cached = cache(findReviewById);

export { findReviewById };
