import { or, type SQL, sql } from "drizzle-orm";
import { restaurantsTable } from "@/db/schema";
import { getCusineDisplayName } from "@/features/restaurants/category-filter-option";
import type { CategorySlug } from "@/models/restaurants/category-slug";
import type { CuisineDisplayName } from "@/models/restaurants/cuisine-display-name";

function buildCategoriesCondition(categories: CategorySlug[]): SQL | undefined {
  if (categories.length === 0) return undefined;

  const cuisineValues: CuisineDisplayName[] = categories.map(getCusineDisplayName);

  // Build OR conditions for JSON array matching.
  const conditions = cuisineValues.map(
    (cuisine) => sql`EXISTS (
      SELECT 1 FROM json_each(${restaurantsTable.cuisine})
      WHERE json_each.value = ${cuisine}
    )`
  );

  return or(...conditions);
}

export { buildCategoriesCondition };
