import "server-only";
import { queryOptions } from "@tanstack/react-query";
import { searchUserReviews } from "@/services/reviews/search-user-reviews";
import { type UserReviewsQueryOptionsParams, userReviewsSearchQueryKey } from "./query-key";

type UserReviewsQueryOptionsParamsWithUserId = UserReviewsQueryOptionsParams & {
  userId: string;
};

function userReviewsQueryOptions(params: UserReviewsQueryOptionsParamsWithUserId) {
  return queryOptions({
    queryKey: userReviewsSearchQueryKey(params),
    async queryFn() {
      return await searchUserReviews.cached(params.userId, params.page);
    }
  });
}

export { userReviewsQueryOptions, type UserReviewsQueryOptionsParamsWithUserId };
