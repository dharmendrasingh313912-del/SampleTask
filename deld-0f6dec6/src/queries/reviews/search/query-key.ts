type ReviewsQueryOptionsParams = {
  restaurantId: string;
  page: number;
};

function reviewsSearchQueryKey(params: ReviewsQueryOptionsParams) {
  return ["reviews", params.restaurantId, params.page] as const;
}

export { type ReviewsQueryOptionsParams, reviewsSearchQueryKey };
