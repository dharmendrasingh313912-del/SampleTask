import "server-only";
import { queryOptions } from "@tanstack/react-query";
import { searchRestaurantReviews } from "@/services/reviews/search-restaurant-reviews";
import { type ReviewsQueryOptionsParams, reviewsSearchQueryKey } from "./query-key";

function reviewsQueryOptions(params: ReviewsQueryOptionsParams) {
  return queryOptions({
    queryKey: reviewsSearchQueryKey(params),
    async queryFn() {
      return await searchRestaurantReviews.cached(params.restaurantId, params.page);
    }
  });
}

export { reviewsQueryOptions, type ReviewsQueryOptionsParams };
