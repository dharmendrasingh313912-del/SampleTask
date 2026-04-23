import "server-only";
import { queryOptions } from "@tanstack/react-query";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { findRestaurant } from "@/services/restaurants/find-restaurant";
import { restaurantQueryKey } from "./query-key";

function restaurantQueryOptions(id: string) {
  return queryOptions({
    queryKey: restaurantQueryKey(id),
    async queryFn(): Promise<Restaurant | null> {
      return await findRestaurant.cached(id);
    }
  });
}

export { restaurantQueryOptions };
