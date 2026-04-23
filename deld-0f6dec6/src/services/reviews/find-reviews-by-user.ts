import debugLib from "debug";
import { count, eq } from "drizzle-orm";
import { cache } from "react";
import { reviewsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Review } from "@/models/reviews/review";

const debug = debugLib("services:reviews:find:by-user-lookup");

async function findReviewsByUser(userId: string): Promise<Review[]> {
  debug(`Finding reviews by user ${userId}`);

  const results = await db
    .select({
      review: reviewsTable,
      user: usersTable
    })
    .from(reviewsTable)
    .innerJoin(usersTable, eq(reviewsTable.userId, usersTable.id))
    .where(eq(reviewsTable.userId, userId))
    .all();

  if (results.length === 0) {
    debug(`No reviews found for user ${userId}`);
    return [];
  }

  debug(`Found ${results.length} reviews for user ${userId}`);

  const userReviewCountResult = await db
    .select({ count: count() })
    .from(reviewsTable)
    .where(eq(reviewsTable.userId, userId))
    .get();

  const userReviewCount = userReviewCountResult?.count ?? 0;

  return results.map((result) => ({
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
  }));
}

findReviewsByUser.cached = cache(findReviewsByUser);

export { findReviewsByUser };
