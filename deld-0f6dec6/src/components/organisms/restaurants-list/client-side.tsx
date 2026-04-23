"use client";
import { RestaurantCard } from "@/components/molecules/restaurant-card/restaurant-card";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { Divider } from "../../atoms/divider/divider";
import { PrimaryPagination } from "../../molecules/pagination/primary/primary-pagination";
import { RestaurantsListSection } from "../restaurants-list-section/restaurant-list";
import { useRestaurantsList } from "../restaurants-list-section/use-restaurants-list";
import { NoResultsForLocation } from "./no-results-for-location";
import { NoResultsForSearchTerm } from "./no-results-for-search-term";

function getTitle(params: { hasResults: boolean; hasLocation: boolean; location: string | null }): string {
  const { hasResults, hasLocation, location } = params;
  const fallbackLocation = "San Francisco, California";

  if (!hasResults && !hasLocation) {
    return `No results for ${fallbackLocation}`;
  }

  if (!hasResults && hasLocation) {
    return "Sorry, but we didn't understand the location you entered.";
  }

  return `Best Restaurants Near ${location || fallbackLocation}`;
}

function ClientSideRestaurantsList() {
  const { restaurants, totalPages } = useRestaurantsList();
  const { params, actions } = useRestaurantsSearch();

  const hasResults = restaurants.length > 0;
  const hasLocation = params.location !== null && params.location.trim().length > 0;

  const title = getTitle({ hasResults, hasLocation, location: params.location });

  return (
    <RestaurantsListSection pretitle={"Restaurants"} title={title} sort={hasResults || !hasLocation}>
      <div className="flex flex-col">
        {hasResults ?
          restaurants.map((restaurant: Restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)
        : hasLocation ?
          <NoResultsForLocation />
        : <NoResultsForSearchTerm />}
      </div>

      {hasResults && (
        <>
          <Divider />

          <div className="my-[50px]">
            <PrimaryPagination page={params.page} totalPages={totalPages} setPage={actions.setPage} />
          </div>
        </>
      )}
    </RestaurantsListSection>
  );
}

export { ClientSideRestaurantsList };
