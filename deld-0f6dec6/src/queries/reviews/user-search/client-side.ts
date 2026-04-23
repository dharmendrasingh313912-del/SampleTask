import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { SearchUserReviewsResult } from "@/services/reviews/search-user-reviews";
import { type UserReviewsQueryOptionsParams, userReviewsSearchQueryKey } from "./query-key";

type QueryUserReviewsResponse = {
  success: true;
  data: SearchUserReviewsResult;
};

function userReviewsQueryOptions(params: UserReviewsQueryOptionsParams) {
  return queryOptions({
    queryKey: userReviewsSearchQueryKey(params),
    async queryFn(): Promise<QueryUserReviewsResponse["data"]> {
      const response = await axios.get<QueryUserReviewsResponse>("/api/reviews/search", {
        params
      });

      return response.data.data;
    }
  });
}

export { type QueryUserReviewsResponse, userReviewsQueryOptions, type UserReviewsQueryOptionsParams };
