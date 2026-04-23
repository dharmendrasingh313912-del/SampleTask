"use client";

import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";

function NoResultsForLocation() {
  const { params } = useRestaurantsSearch();
  const { location } = params;

  return (
    <div className="flex flex-col gap-2 pt-6 pb-12" data-testid="no-results-for-location">
      <div className="mx-6">
        <p className="mb-4 text-base font-bold">We accept locations in the following forms:</p>
        <div className="mb-6 flex flex-col text-sm font-medium">
          <p>706 Mission St, San Francisco, CA</p>
          <p>San Francisco, CA</p>
          <p>San Francisco, CA 94103</p>
          <p>94103</p>
        </div>
        <p className="text-foreground text-sm font-bold">
          Also, it&apos;s possible we don&apos;t have a listing for {location}. In that case, you should try adding a
          zip, or try a larger nearby city.
        </p>
      </div>
    </div>
  );
}

export { NoResultsForLocation };
