import type { RestaurantsSearchParams } from "@/models/restaurants/restaurants-search-params";

type RestaurantsQueryOptionsParams = RestaurantsSearchParams;

function restaurantsSearchQueryKey(params: RestaurantsQueryOptionsParams) {
  return ["restaurants", params] as const;
}

export { type RestaurantsQueryOptionsParams, restaurantsSearchQueryKey };
