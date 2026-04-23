import debugLib from "debug";
import { and, count, desc, eq, like, or, sql } from "drizzle-orm";
import { cache } from "react";
import { restaurantsTable, reviewsTable } from "@/db/schema";
import { db } from "@/db/setup-db";
import type { FeatureFilterOption } from "@/models/restaurants/feature-filter-option";
import type { Restaurant } from "@/models/restaurants/restaurant";
import type { RestaurantsSearchParams } from "@/models/restaurants/restaurants-search-params";
import { buildCategoriesCondition } from "./build-categories-condition";
import { buildDistanceCondition } from "./build-distance-condition";
import { buildOpenNowCondition } from "./build-open-now-condition";
import { mapSuggestedFilterToFeatureKey } from "./map-suggested-filter-to-feature-key";

const debug = debugLib("services:restaurants:query");

const LIMIT = 10;

type QueryRestaurantsParams = Partial<RestaurantsSearchParams>;

type QueryRestaurantsResult = {
  restaurants: Restaurant[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
};

async function queryRestaurants(params: QueryRestaurantsParams): Promise<QueryRestaurantsResult> {
  const {
    page: rawPage,
    query,
    location,
    sort = "recommended",
    price,
    suggested,
    categories,
    features,
    openNow,
    distance
  } = params;
  const page = rawPage ?? 1;
  debug(
    `Querying restaurants: ${JSON.stringify({ page, query, location, sort, price, suggested, categories, features, openNow, distance })}`
  );
  const offset = (page - 1) * LIMIT;

  const whereConditions = [];

  if (query && query.trim()) {
    const queryTerm = query.trim();
    whereConditions.push(like(restaurantsTable.name, `%${queryTerm}%`));
  }

  if (location && location.trim()) {
    const locationTerm = location.trim();
    whereConditions.push(
      or(
        sql`json_extract(${restaurantsTable.location}, '$.address.street') LIKE ${`%${locationTerm}%`}`,
        sql`json_extract(${restaurantsTable.location}, '$.address.city') LIKE ${`%${locationTerm}%`}`,
        sql`json_extract(${restaurantsTable.location}, '$.neighborhood') LIKE ${`%${locationTerm}%`}`,
        sql`json_extract(${restaurantsTable.location}, '$.district') LIKE ${`%${locationTerm}%`}`
      )
    );
  }

  if (price) {
    whereConditions.push(eq(restaurantsTable.priceRange, price));
  }

  if (suggested && suggested.length > 0) {
    const suggestedConditions = suggested.map((filter) => {
      const featureKey = mapSuggestedFilterToFeatureKey(filter);
      return sql`json_extract(${restaurantsTable.features}, ${`$.${featureKey}`}) = 1`;
    });
    whereConditions.push(and(...suggestedConditions)!);
  }

  if (categories && categories.length > 0) {
    const categoriesCondition = buildCategoriesCondition(categories);
    if (categoriesCondition) {
      whereConditions.push(categoriesCondition);
    }
  }

  if (features && features.length > 0) {
    const featuresConditions = features.map((feature: FeatureFilterOption) => {
      return sql`json_extract(${restaurantsTable.features}, ${`$.${feature}`}) = 1`;
    });
    whereConditions.push(and(...featuresConditions)!);
  }

  if (openNow) {
    const openNowCondition = buildOpenNowCondition();
    if (openNowCondition) {
      whereConditions.push(openNowCondition);
    }
  }

  if (distance) {
    const distanceCondition = buildDistanceCondition(distance);
    if (distanceCondition) {
      whereConditions.push(distanceCondition);
    }
  }

  const whereClause = whereConditions.length > 0 ? and(...whereConditions) : undefined;

  const countResult = await db.select({ totalCount: count() }).from(restaurantsTable).where(whereClause).all();
  const totalCount = countResult[0]?.totalCount ?? 0;

  const reviewCountColumn = count(reviewsTable.id);

  let orderByClause;
  switch (sort) {
    case "highest-rated":
      orderByClause = desc(restaurantsTable.rating);
      break;
    case "most-reviewed":
      orderByClause = desc(reviewCountColumn);
      break;
    case "newest":
      orderByClause = desc(restaurantsTable.createdAt);
      break;
    case "recommended":
    default:
      orderByClause = desc(sql.raw("restaurants.rating * log(count(reviews.id) + 1)"));
      break;
  }

  const restaurantsWithReviewCount = await db
    .select({
      restaurant: restaurantsTable,
      reviewCount: reviewCountColumn
    })
    .from(restaurantsTable)
    .leftJoin(reviewsTable, eq(restaurantsTable.id, reviewsTable.restaurantId))
    .where(whereClause)
    .groupBy(restaurantsTable.id)
    .orderBy(orderByClause)
    .limit(LIMIT)
    .offset(offset)
    .all();

  const restaurants: Restaurant[] = restaurantsWithReviewCount.map(({ restaurant, reviewCount }) => ({
    ...restaurant,
    reviewCount
  }));

  const totalPages = Math.ceil(totalCount / LIMIT);
  debug(`Query completed: ${JSON.stringify({ retrieved: restaurants.length, page, totalPages, totalCount })}`);

  return {
    restaurants,
    totalCount,
    page,
    limit: LIMIT,
    totalPages
  };
}

queryRestaurants.cached = cache(queryRestaurants);

export { queryRestaurants, type QueryRestaurantsParams, type QueryRestaurantsResult };
