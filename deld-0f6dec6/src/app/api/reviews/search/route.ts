import { NextResponse } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { searchUserReviews, type SearchUserReviewsResult } from "@/services/reviews/search-user-reviews";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";

type SearchUserReviewsResponse = {
  success: true;
  data: SearchUserReviewsResult;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (request: AuthenticatedRequest): Promise<NextResponse<SearchUserReviewsResponse>> => {
    const authenticatedUser = request.meta.user;

    const searchParams = request.nextUrl.searchParams;
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));

    const data = await searchUserReviews(authenticatedUser.id, page);

    const response: SearchUserReviewsResponse = {
      success: true,
      data
    };

    return NextResponse.json(response);
  })
  .build();
