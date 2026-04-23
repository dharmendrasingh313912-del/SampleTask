import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Restaurant } from "@/models/restaurants/restaurant";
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
      await new Promise((resolve) => setTimeout(resolve, 5_000));
      const response = await axios.get<GetRestaurantResponse>(`/api/restaurants/${id}`);

      return response.data.data.restaurant;
    }
  });
}

export { type GetRestaurantResponse, restaurantQueryOptions };
