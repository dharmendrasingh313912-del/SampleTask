import { useSuspenseQuery } from "@tanstack/react-query";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { restaurantsQueryOptions } from "@/queries/restaurants/search/client-side";

type UseRestaurantsListReturn = {
  restaurants: Restaurant[];
  totalPages: number;
};

function useRestaurantsList(): UseRestaurantsListReturn {
  const { params } = useRestaurantsSearch();
  const { data } = useSuspenseQuery(restaurantsQueryOptions({ ...params }));
  const { restaurants, totalPages } = data;

  return { restaurants, totalPages };
}

export { useRestaurantsList, type UseRestaurantsListReturn };
