import debugLib from "debug";
import { sql } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db/setup-db";
import { CATEGORIES_DICTIONARY } from "@/features/restaurants/category-filter-option";
import type { CategorySlug } from "@/models/restaurants/category-slug";

const debug = debugLib("services:restaurants:popular-categories");

type PopularCategory = {
  cuisine: string;
  count: number;
};

async function getPopularCategories(limit: number = 6): Promise<CategorySlug[]> {
  debug(`Fetching top ${limit} popular categories`);

  const result = await db.all<PopularCategory>(sql`
    SELECT json_each.value as cuisine, COUNT(*) as count
    FROM restaurants, json_each(restaurants.cuisine)
    GROUP BY json_each.value
    ORDER BY count DESC
    LIMIT ${limit}
  `);

  // Map cuisine display names back to category IDs.
  const cuisineToCategoryMap = new Map<string, CategorySlug>();
  for (const [categoryId, cuisineName] of Object.entries(CATEGORIES_DICTIONARY)) {
    cuisineToCategoryMap.set(cuisineName, categoryId as CategorySlug);
  }

  // Filter and map results to category IDs.
  const popularCategories = result
    .map((row) => cuisineToCategoryMap.get(row.cuisine))
    .filter((categoryId): categoryId is CategorySlug => {
      return categoryId !== undefined && categoryId in CATEGORIES_DICTIONARY;
    });

  debug(`Found ${popularCategories.length} popular cuisines in the database: ${JSON.stringify(popularCategories)}`);

  return popularCategories;
}

getPopularCategories.cached = cache(getPopularCategories);

export { getPopularCategories };
