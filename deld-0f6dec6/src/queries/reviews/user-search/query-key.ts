type UserReviewsQueryOptionsParams = {
  page: number;
};

function userReviewsSearchQueryKey(params: UserReviewsQueryOptionsParams) {
  return ["user-reviews", params.page] as const;
}

export { type UserReviewsQueryOptionsParams, userReviewsSearchQueryKey };
