import debugLib from "debug";
import { count, eq } from "drizzle-orm";
import { cache } from "react";
import { restaurantsTable, reviewsTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { Restaurant } from "@/models/restaurants/restaurant";

const debug = debugLib("services:restaurants:find");

async function findRestaurant(id: string): Promise<Restaurant | null> {
  debug(`Finding restaurant with id: ${id}`);

  const result = await db
    .select({
      restaurant: restaurantsTable,
      reviewCount: count(reviewsTable.id)
    })
    .from(restaurantsTable)
    .leftJoin(reviewsTable, eq(restaurantsTable.id, reviewsTable.restaurantId))
    .where(eq(restaurantsTable.id, id))
    .groupBy(restaurantsTable.id)
    .get();

  if (!result) {
    debug(`Restaurant ${id} not found`);
    return null;
  }

  debug(`Restaurant ${id} found with ${result.reviewCount} reviews`);

  return {
    ...result.restaurant,
    reviewCount: result.reviewCount
  };
}

findRestaurant.cached = cache(findRestaurant);

export { findRestaurant };
