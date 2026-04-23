import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { CATEGORY_SLUGS } from "@/features/restaurants/category-filter-option";
import { DISTANCE_FILTER_VALUES } from "@/features/restaurants/distance-filter-option";
import { FEATURE_FILTER_VALUES } from "@/features/restaurants/feature-filter-option";
import { PRICE_RANGE_VALUES } from "@/features/restaurants/price-range";
import { RESTAURANT_SORT_VALUES } from "@/features/restaurants/restaurant-sort-option";
import { SUGGESTED_FILTER_VALUES } from "@/features/restaurants/suggested-filter-option";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import {
  queryRestaurants,
  type QueryRestaurantsResult
} from "@/services/restaurants/query-restaurants/query-restaurants";

type QueryRestaurantsResponse = {
  success: true;
  data: QueryRestaurantsResult;
};

const queryRestaurantsSchema = z.object({
  page: z.number().int().positive().optional(),
  query: z.string().nullable().default(null),
  location: z.string().nullable().default(null),
  sort: z.enum(RESTAURANT_SORT_VALUES).optional(),
  price: z.enum(PRICE_RANGE_VALUES).nullable().default(null),
  suggested: z.array(z.enum(SUGGESTED_FILTER_VALUES)).optional(),
  categories: z.array(z.enum(CATEGORY_SLUGS)).optional(),
  features: z.array(z.enum(FEATURE_FILTER_VALUES)).optional(),
  openNow: z.boolean().default(false),
  distance: z.enum(DISTANCE_FILTER_VALUES).nullable().default(null)
});

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<QueryRestaurantsResponse>> => {
    const body = await request.json();
    const parsed = queryRestaurantsSchema.parse(body);

    const data = await queryRestaurants({
      page: parsed.page,
      query: parsed.query,
      location: parsed.location,
      sort: parsed.sort,
      price: parsed.price,
      suggested: parsed.suggested,
      categories: parsed.categories,
      features: parsed.features,
      openNow: parsed.openNow,
      distance: parsed.distance
    });

    const response: QueryRestaurantsResponse = {
      success: true,
      data
    };

    return NextResponse.json(response);
  })
  .build();
