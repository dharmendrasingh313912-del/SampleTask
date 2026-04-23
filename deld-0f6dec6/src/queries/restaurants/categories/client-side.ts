import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import { restaurantCategoriesQueryKey } from "./query-key";

type ListUniqueCategoriesResponse = {
  success: true;
  data: {
    categories: string[];
  };
};

function restaurantCategoriesQueryOptions(category?: string) {
  return queryOptions({
    queryKey: restaurantCategoriesQueryKey(category),
    async queryFn(): Promise<string[]> {
      const response = await axios.get<ListUniqueCategoriesResponse>("/api/restaurants/categories", {
        params: { category }
      });
      return response.data.data.categories;
    }
  });
}

export { type ListUniqueCategoriesResponse, restaurantCategoriesQueryOptions };
