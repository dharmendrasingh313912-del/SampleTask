import { NextResponse } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { getUniqueCategories } from "@/services/restaurants/get-unique-categories";

type ListUniqueCategoriesData = {
  categories: string[];
};

type ListUniqueCategoriesResponse = {
  success: true;
  data: ListUniqueCategoriesData;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request): Promise<NextResponse<ListUniqueCategoriesResponse>> => {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || undefined;

    const categories = await getUniqueCategories(category);

    const response: ListUniqueCategoriesResponse = {
      success: true,
      data: {
        categories
      }
    };

    return NextResponse.json(response);
  })
  .build();
