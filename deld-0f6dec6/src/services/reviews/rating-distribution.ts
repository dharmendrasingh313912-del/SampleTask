import debugLib from "debug";
import { count, eq } from "drizzle-orm";
import { cache } from "react";
import { reviewsTable } from "@/db/schema";
import { db } from "@/db/setup-db";

const debug = debugLib("services:reviews:rating-distribution");

type RatingDistribution = {
  "5": number;
  "4": number;
  "3": number;
  "2": number;
  "1": number;
};

async function getRatingDistribution(restaurantId: string): Promise<RatingDistribution> {
  debug(`Getting rating distribution: restaurantId=${restaurantId}`);

  const results = await db
    .select({
      rating: reviewsTable.rating,
      count: count()
    })
    .from(reviewsTable)
    .where(eq(reviewsTable.restaurantId, restaurantId))
    .groupBy(reviewsTable.rating)
    .all();

  const distribution: RatingDistribution = {
    "5": 0,
    "4": 0,
    "3": 0,
    "2": 0,
    "1": 0
  };

  for (const result of results) {
    const ratingKey = String(result.rating) as keyof RatingDistribution;
    if (ratingKey in distribution) {
      distribution[ratingKey] = result.count;
    }
  }

  debug(`Rating distribution retrieved: restaurantId=${restaurantId}, distribution=${JSON.stringify(distribution)}`);

  return distribution;
}

getRatingDistribution.cached = cache(getRatingDistribution);

export { getRatingDistribution, type RatingDistribution };
