import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { RestaurantMapMarker } from "@/models/restaurants/restaurant-map-marker";
import { restaurantMapMarkersQueryKey } from "./query-key";

type ListRestaurantMapMarkersResponse = {
  success: true;
  data: {
    markers: RestaurantMapMarker[];
  };
};

function restaurantMapMarkersQueryOptions() {
  return queryOptions({
    queryKey: restaurantMapMarkersQueryKey(),
    async queryFn(): Promise<RestaurantMapMarker[]> {
      const response = await axios.get<ListRestaurantMapMarkersResponse>("/api/restaurants/map/markers");
      return response.data.data.markers;
    }
  });
}

export { type ListRestaurantMapMarkersResponse, restaurantMapMarkersQueryOptions };
