import { NextRequest, NextResponse } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import {
  searchRestaurantReviews,
  type SearchRestaurantReviewsResult
} from "@/services/reviews/search-restaurant-reviews";
import type { RouteContext } from "@/types/next/route-context";

type SearchRestaurantReviewsResponse = {
  success: true;
  data: SearchRestaurantReviewsResult;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(
    async (request: NextRequest, context: RouteContext): Promise<NextResponse<SearchRestaurantReviewsResponse>> => {
      const params = await context.params;
      const id = params["id"];

      if (typeof id !== "string") {
        throw new BadRequestException({ message: "Invalid restaurant ID" });
      }

      const searchParams = request.nextUrl.searchParams;
      const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));

      const data = await searchRestaurantReviews(id, page);

      const response: SearchRestaurantReviewsResponse = {
        success: true,
        data
      };

      return NextResponse.json(response);
    }
  )
  .build();
