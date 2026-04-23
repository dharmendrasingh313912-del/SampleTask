import debugLib from "debug";
import { count, desc, eq } from "drizzle-orm";
import { cache } from "react";
import { reviewsTable, usersTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Review } from "@/models/reviews/review";

const debug = debugLib("services:reviews:search:by-user-lookup");

const LIMIT = 10;

type SearchUserReviewsResult = {
  reviews: Review[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
};

async function searchUserReviews(userId: string, page: number): Promise<SearchUserReviewsResult> {
  debug(`Searching user reviews: ${JSON.stringify({ userId, page })}`);
  const offset = (page - 1) * LIMIT;

  const countResult = await db
    .select({ totalCount: count() })
    .from(reviewsTable)
    .where(eq(reviewsTable.userId, userId))
    .all();
  const totalCount = countResult[0]?.totalCount ?? 0;

  const userReviewCountResult = await db
    .select({ count: count() })
    .from(reviewsTable)
    .where(eq(reviewsTable.userId, userId))
    .all();
  const userReviewCount = userReviewCountResult[0]?.count ?? 0;

  const results = await db
    .select({
      review: reviewsTable,
      user: usersTable
    })
    .from(reviewsTable)
    .innerJoin(usersTable, eq(reviewsTable.userId, usersTable.id))
    .where(eq(reviewsTable.userId, userId))
    .orderBy(desc(reviewsTable.date))
    .limit(LIMIT)
    .offset(offset)
    .all();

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
      reviewCount: userReviewCount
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
  debug(`Search completed: ${JSON.stringify({ userId, retrieved: reviews.length, page, totalPages, totalCount })}`);

  return {
    reviews,
    totalCount,
    page,
    limit: LIMIT,
    totalPages
  };
}

searchUserReviews.cached = cache(searchUserReviews);

export { searchUserReviews, type SearchUserReviewsResult };
