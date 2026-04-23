import "server-only";
import { queryOptions } from "@tanstack/react-query";
import { listRestaurantMapMarkers } from "@/services/restaurants/list-restaurant-map-markers";
import { restaurantMapMarkersQueryKey } from "./query-key";

function restaurantMapMarkersQueryOptions() {
  return queryOptions({
    queryKey: restaurantMapMarkersQueryKey(),
    async queryFn() {
      return await listRestaurantMapMarkers.cached();
    }
  });
}

export { restaurantMapMarkersQueryOptions };
