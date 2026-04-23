import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { type RestaurantsQueryOptionsParams, restaurantsSearchQueryKey } from "./query-key";

type QueryRestaurantsResponse = {
  success: true;
  data: {
    restaurants: Restaurant[];
    totalCount: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

function restaurantsQueryOptions(params: RestaurantsQueryOptionsParams) {
  return queryOptions({
    queryKey: restaurantsSearchQueryKey(params),
    async queryFn(): Promise<QueryRestaurantsResponse["data"]> {
      const response = await axios.post<QueryRestaurantsResponse>("/api/restaurants/query", params);

      return response.data.data;
    }
  });
}

export { type QueryRestaurantsResponse, restaurantsQueryOptions, type RestaurantsQueryOptionsParams };
