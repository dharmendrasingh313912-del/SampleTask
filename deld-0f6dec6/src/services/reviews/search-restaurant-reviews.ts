import debugLib from "debug";
import { count, desc, eq, inArray } from "drizzle-orm";
import { cache } from "react";
import { reviewsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Review } from "@/models/reviews/review";

const debug = debugLib("services:reviews:search:by-restaurant-lookup");

const LIMIT = 10;

type SearchRestaurantReviewsResult = {
  reviews: Review[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
};

async function searchRestaurantReviews(restaurantId: string, page: number): Promise<SearchRestaurantReviewsResult> {
  debug(`Searching reviews: ${JSON.stringify({ restaurantId, page })}`);
  const offset = (page - 1) * LIMIT;

  const countResult = await db
    .select({ totalCount: count() })
    .from(reviewsTable)
    .where(eq(reviewsTable.restaurantId, restaurantId))
    .all();
  const totalCount = countResult[0]?.totalCount ?? 0;

  const results = await db
    .select({
      review: reviewsTable,
      user: usersTable,
      userReviewCount: count(reviewsTable.id)
    })
    .from(reviewsTable)
    .innerJoin(usersTable, eq(reviewsTable.userId, usersTable.id))
    .where(eq(reviewsTable.restaurantId, restaurantId))
    .orderBy(desc(reviewsTable.date))
    .limit(LIMIT)
    .offset(offset)
    .groupBy(reviewsTable.id, usersTable.id)
    .all();

  const userIds = Array.from(new Set(results.map((row) => row.user.id)));

  const userReviewCountsResult = await db
    .select({
      userId: reviewsTable.userId,
      count: count()
    })
    .from(reviewsTable)
    .where(inArray(reviewsTable.userId, userIds))
    .groupBy(reviewsTable.userId)
    .all();

  const userReviewCounts = new Map<string, number>(userReviewCountsResult.map((row) => [row.userId, row.count]));

  const reviews: Review[] = results.map((row) => ({
    id: row.review.id,
    restaurantId: row.review.restaurantId,
    user: {
      id: row.user.id,
      username: row.user.username,
      email: row.user.email,
      firstName: row.user.firstName,
      lastName: row.user.lastName,
      avatar: row.user.avatar,
      location: row.user.location,
      reviewCount: userReviewCounts.get(row.user.id) ?? 0
    },
    rating: row.review.rating,
    title: row.review.title,
    text: row.review.text,
    date: row.review.date,
    helpful: row.review.helpful,
    photos: row.review.photos,
    tags: row.review.tags,
    dishTags: row.review.dishTags,
    visitType: row.review.visitType,
    partySize: row.review.partySize,
    occasion: row.review.occasion,
    createdAt: row.review.createdAt,
    updatedAt: row.review.updatedAt
  }));

  const totalPages = Math.ceil(totalCount / LIMIT);
  debug(
    `Search completed: ${JSON.stringify({ restaurantId, retrieved: reviews.length, page, totalPages, totalCount })}`
  );

  return {
    reviews,
    totalCount,
    page,
    limit: LIMIT,
    totalPages
  };
}

searchRestaurantReviews.cached = cache(searchRestaurantReviews);

export { searchRestaurantReviews, type SearchRestaurantReviewsResult };
