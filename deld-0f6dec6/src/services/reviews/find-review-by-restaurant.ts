import debugLib from "debug";
import { and, count, eq } from "drizzle-orm";
import { cache } from "react";
import { reviewsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Review } from "@/models/reviews/review";

const debug = debugLib("services:reviews:find:by-restaurant-lookup");

async function findReviewByRestaurant(restaurantId: string, userId?: string): Promise<Review | null> {
  debug(`Finding review for restaurant ${restaurantId}${userId ? ` by user ${userId}` : ""}`);

  const conditions =
    userId ?
      and(eq(reviewsTable.restaurantId, restaurantId), eq(reviewsTable.userId, userId))
    : eq(reviewsTable.restaurantId, restaurantId);

  const result = await db
    .select({
      review: reviewsTable,
      user: usersTable
    })
    .from(reviewsTable)
    .innerJoin(usersTable, eq(reviewsTable.userId, usersTable.id))
    .where(conditions)
    .get();

  if (result) {
    debug(`Found review ${result.review.id} for restaurant ${restaurantId}${userId ? ` by user ${userId}` : ""}`);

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
    debug(`No review found for restaurant ${restaurantId}${userId ? ` by user ${userId}` : ""}`);
    return null;
  }
}

findReviewByRestaurant.cached = cache(findReviewByRestaurant);

export { findReviewByRestaurant };
