"use client";

import { Fragment, type ReactNode } from "react";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import type { AppliedFilter } from "@/contexts/use-applied-filters";
import { CATEGORIES_DICTIONARY } from "@/features/restaurants/category-filter-option";
import { DISTANCE_FILTER_LABELS } from "@/features/restaurants/distance-filter-option";
import { FEATURE_FILTER_OPTIONS } from "@/features/restaurants/feature-filter-option";
import { SUGGESTED_FILTER_LABELS } from "@/features/restaurants/suggested-filter-option";

function insertBetween<T>(arr: T[], separator: T): T[] {
  return arr.reduce((acc, item, i) => (i === 0 ? [item] : [...acc, separator, item]), [] as T[]);
}

function getFilterLabel(filter: AppliedFilter): string {
  switch (filter.type) {
    case "price":
      return filter.value;
    case "suggested":
      return SUGGESTED_FILTER_LABELS[filter.value];
    case "category":
      return CATEGORIES_DICTIONARY[filter.value];
    case "feature":
      return FEATURE_FILTER_OPTIONS[filter.value];
    case "openNow":
      return "Open Now";
    case "distance":
      return DISTANCE_FILTER_LABELS[filter.value];
  }
}

export function AppliedFiltersList() {
  const { appliedFilters } = useRestaurantsSearch();

  const filterElements: ReactNode[] = appliedFilters.map((filter) => (
    <span key={`${filter.type}-${filter.value}`}>{getFilterLabel(filter)}</span>
  ));

  const separator = (
    <span data-separator="true" className="text-xs">
      •
    </span>
  );

  const filtersWithSeparators = insertBetween(filterElements, separator);

  return (
    <div
      className="text-secondary-foreground flex flex-wrap items-center gap-x-1 gap-y-0 text-xs leading-4 font-medium"
      data-testid="applied-filters-list"
    >
      {filtersWithSeparators.map((item, index) => (
        <Fragment key={index}>{item}</Fragment>
      ))}
    </div>
  );
}
