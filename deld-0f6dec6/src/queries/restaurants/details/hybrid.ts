import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { isSSR } from "@/utils/next/is-ssr";
import { restaurantQueryKey } from "./query-key";

type GetRestaurantResponse = {
  success: true;
  data: {
    restaurant: Restaurant;
  };
};

function restaurantQueryOptions(id: string) {
  return queryOptions({
    queryKey: restaurantQueryKey(id),
    async queryFn(): Promise<Restaurant | null> {
      if (isSSR()) {
        const { findRestaurant } = await import("@/services/restaurants/find-restaurant");
        return await findRestaurant.cached(id);
      } else {
        const response = await axios.get<GetRestaurantResponse>(`/api/restaurants/${id}`);
        return response.data.data.restaurant;
      }
    }
  });
}

export { type GetRestaurantResponse, restaurantQueryOptions };
