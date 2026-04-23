import type { DistanceFilterOption } from "@/models/restaurants/distance-filter-option";
import type { FeatureFilterOption } from "@/models/restaurants/feature-filter-option";
import type { PriceRange } from "@/models/restaurants/price-range";
import type { RestaurantsSearchParams } from "@/models/restaurants/restaurants-search-params";
import type { SuggestedFilterOption } from "@/models/restaurants/suggested-filter-option";
import type { CategorySlug } from "../models/restaurants/category-slug";

type AppliedFilter =
  | { type: "price"; value: PriceRange }
  | { type: "suggested"; value: SuggestedFilterOption }
  | { type: "category"; value: CategorySlug }
  | { type: "feature"; value: FeatureFilterOption }
  | { type: "openNow"; value: "open-now" }
  | { type: "distance"; value: DistanceFilterOption };

function useAppliedFilters(params: RestaurantsSearchParams): AppliedFilter[] {
  const appliedFilters: AppliedFilter[] = [];

  if (params.price) {
    appliedFilters.push({
      type: "price",
      value: params.price
    });
  }

  if (params.suggested && params.suggested.length > 0) {
    params.suggested.forEach((filter) => {
      appliedFilters.push({
        type: "suggested",
        value: filter
      });
    });
  }

  if (params.categories && params.categories.length > 0) {
    params.categories.forEach((filter) => {
      appliedFilters.push({
        type: "category",
        value: filter
      });
    });
  }

  if (params.features && params.features.length > 0) {
    params.features.forEach((filter) => {
      appliedFilters.push({
        type: "feature",
        value: filter
      });
    });
  }

  if (params.openNow) {
    appliedFilters.push({
      type: "openNow",
      value: "open-now"
    });
  }

  if (params.distance) {
    appliedFilters.push({
      type: "distance",
      value: params.distance
    });
  }

  return appliedFilters;
}

export { type AppliedFilter, useAppliedFilters };
