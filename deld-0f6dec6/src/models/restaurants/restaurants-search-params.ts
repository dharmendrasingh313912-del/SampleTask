import type { CategorySlug } from "./category-slug";
import type { DistanceFilterOption } from "./distance-filter-option";
import type { FeatureFilterOption } from "./feature-filter-option";
import type { PriceRange } from "./price-range";
import type { RestaurantSortOption } from "./restaurant-sort-option";
import type { SuggestedFilterOption } from "./suggested-filter-option";

/**
 * Shared type for restaurant search parameters.
 * This ensures consistency across:
 * - RestaurantsSearchContext (UI state)
 * - queryRestaurants service (backend query)
 * - restaurantsQueryOptions (React Query)
 */
export type RestaurantsSearchParams = {
  page: number;
  query: string | null;
  location: string | null;
  sort: RestaurantSortOption;
  price: PriceRange | null;
  suggested: SuggestedFilterOption[];
  categories: CategorySlug[];
  features: FeatureFilterOption[];
  openNow: boolean;
  distance: DistanceFilterOption | null;
};
