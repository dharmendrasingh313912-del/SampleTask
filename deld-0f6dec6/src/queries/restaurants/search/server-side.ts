import "server-only";
import { queryOptions } from "@tanstack/react-query";
import { queryRestaurants } from "@/services/restaurants/query-restaurants/query-restaurants";
import { type RestaurantsQueryOptionsParams, restaurantsSearchQueryKey } from "./query-key";

function restaurantsQueryOptions(params: RestaurantsQueryOptionsParams) {
  return queryOptions({
    queryKey: restaurantsSearchQueryKey(params),
    async queryFn() {
      return await queryRestaurants.cached(params);
    }
  });
}

export { restaurantsQueryOptions, type RestaurantsQueryOptionsParams };
