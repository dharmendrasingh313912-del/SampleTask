import { getPopularCategories } from "@/services/restaurants/get-popular-categories";
import type { CategorySlug } from "../../../../models/restaurants/category-slug";
import { ClientSideCategoryFilter } from "./client-side";

async function ServerSideCategoryFilter() {
  const popularCategories: readonly CategorySlug[] = await getPopularCategories.cached(6);

  return <ClientSideCategoryFilter popularCategories={popularCategories} />;
}

export { ServerSideCategoryFilter };
