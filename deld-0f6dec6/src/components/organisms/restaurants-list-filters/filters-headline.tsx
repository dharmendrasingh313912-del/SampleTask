"use client";

import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import { AppliedFilters } from "./applied-filters/applied-filters";

export function FiltersHeadline() {
  const { appliedFilters } = useRestaurantsSearch();

  return appliedFilters.length > 0 ? <AppliedFilters /> : <p className="text-base font-bold">Filters</p>;
}
