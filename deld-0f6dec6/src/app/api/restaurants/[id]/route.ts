import { NextResponse } from "next/server";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { findRestaurant } from "@/services/restaurants/find-restaurant";
import type { SuccessResponse } from "@/types/api/responses";
import type { RouteContext } from "@/types/next/route-context";

type GetRestaurantData = {
  restaurant: Restaurant;
};

type GetRestaurantResponse = SuccessResponse<GetRestaurantData>;

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (_request: Request, context: RouteContext): Promise<NextResponse<GetRestaurantResponse>> => {
    const params = await context.params;
    const id = params["id"];

    if (typeof id !== "string") {
      throw new BadRequestException({ message: "Invalid restaurant ID" });
    }

    const restaurant = await findRestaurant(id);

    if (!restaurant) {
      throw new NotFoundException({ message: "Restaurant not found" });
    }

    const response: GetRestaurantResponse = {
      success: true,
      data: {
        restaurant
      }
    };

    return NextResponse.json(response);
  })
  .build();
