import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { SearchRestaurantReviewsResult } from "@/services/reviews/search-restaurant-reviews";
import { type ReviewsQueryOptionsParams, reviewsSearchQueryKey } from "./query-key";

type QueryReviewsResponse = {
  success: true;
  data: SearchRestaurantReviewsResult;
};

function reviewsQueryOptions(params: ReviewsQueryOptionsParams) {
  return queryOptions({
    queryKey: reviewsSearchQueryKey(params),
    async queryFn(): Promise<QueryReviewsResponse["data"]> {
      const response = await axios.get<QueryReviewsResponse>(`/api/restaurants/${params.restaurantId}/reviews/search`, {
        params: { page: params.page }
      });

      return response.data.data;
    }
  });
}

export { type QueryReviewsResponse, reviewsQueryOptions, type ReviewsQueryOptionsParams };
