"use client";

import { Button } from "@/components/atoms/button/button";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import { AppliedFiltersList } from "./applied-filters-list";

export function AppliedFilters() {
  const { appliedFilters, actions } = useRestaurantsSearch();

  return (
    <div className="flex flex-col" data-testid="applied-filters">
      <p className="text-sm font-extrabold" data-testid="filters-count">
        {appliedFilters.length} {appliedFilters.length === 1 ? "filter" : "filters"}
      </p>
      <AppliedFiltersList />
      <Button
        variant="link"
        size="sm"
        onClick={actions.clearFilters}
        className="mt-1 h-auto self-start p-0 text-xs font-medium text-sky-800"
        data-testid="clear-all-filters"
      >
        Clear all
      </Button>
    </div>
  );
}
