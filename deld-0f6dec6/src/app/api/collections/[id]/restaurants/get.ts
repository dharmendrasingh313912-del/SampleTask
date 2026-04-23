import assert from "assert";
import { NextResponse } from "next/server";
import type { CollectionItemWithRestaurant } from "@/models/collections/collection-item-with-restaurant";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import { findRestaurant } from "@/services/restaurants/find-restaurant";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";
import type { RouteContext } from "@/types/next/route-context";

type GetCollectionRestaurantsData = {
  items: CollectionItemWithRestaurant[];
};

type GetCollectionRestaurantsResponse = {
  success: true;
  data: GetCollectionRestaurantsData;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(
    async (
      req: AuthenticatedRequest,
      context: RouteContext
    ): Promise<NextResponse<GetCollectionRestaurantsResponse>> => {
      const user: User = req.meta.user;
      const params = await context.params;
      const collectionId = params["id"];

      if (typeof collectionId !== "string") {
        throw new BadRequestException({
          message: "Collection ID is required"
        });
      }

      const collection = await findCollectionById(collectionId);

      if (!collection) {
        throw new NotFoundException({
          message: "Collection not found"
        });
      }

      if (collection.userId !== user.id) {
        throw new UnauthorizedException({
          message: "You are not authorized to access this collection"
        });
      }

      const itemsWithRestaurants: CollectionItemWithRestaurant[] = await Promise.all(
        collection.items.map(async (item) => {
          const restaurant = await findRestaurant(item.restaurantId);
          assert.ok(restaurant, `Restaurant not found: ${item.restaurantId}`);

          return {
            ...item,
            restaurant
          };
        })
      );

      const response: GetCollectionRestaurantsResponse = {
        success: true,
        data: { items: itemsWithRestaurants }
      };

      return NextResponse.json(response, { status: 200 });
    }
  )
  .build();
