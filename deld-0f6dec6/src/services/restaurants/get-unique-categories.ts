import debugLib from "debug";
import { sql } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db/setup-db";

const debug = debugLib("services:restaurants:unique-categories");

type UniqueCategory = {
  cuisine: string;
};

async function getUniqueCategories(categoryFilter?: string): Promise<string[]> {
  debug(`Fetching unique categories with filter: ${categoryFilter || "none"}`);

  const result = await db.all<UniqueCategory>(sql`
    SELECT DISTINCT json_each.value as cuisine
    FROM restaurants, json_each(restaurants.cuisine)
    ORDER BY cuisine ASC
  `);

  let categories = result.map((row) => row.cuisine);

  if (categoryFilter) {
    const filterLower = categoryFilter.toLowerCase();
    categories = categories.filter((cat) => cat.toLowerCase().includes(filterLower));
    debug(`Filtered to ${categories.length} categories matching "${categoryFilter}"`);
  }

  debug(`Found ${categories.length} unique categories`);

  return categories;
}

getUniqueCategories.cached = cache(getUniqueCategories);

export { getUniqueCategories };
