"use client";

import { RestaurantCardFallback } from "@/components/molecules/restaurant-card/restaurant-card-fallback";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import { RestaurantsListSection } from "../restaurants-list-section/restaurant-list";

function RestaurantsListFallback() {
  const { params } = useRestaurantsSearch();
  const { location } = params;

  const title = `Best Restaurants Near ${location || "San Francisco, California"}`;

  return (
    <RestaurantsListSection pretitle="Restaurants" title={title} sort>
      <div className="flex flex-col">
        {Array.from({ length: 10 }).map((_, index) => (
          <RestaurantCardFallback key={index} />
        ))}
      </div>
    </RestaurantsListSection>
  );
}

export { RestaurantsListFallback };
