import { NextResponse } from "next/server";
import { z } from "zod";
import type { CollectionItem } from "@/models/collections/collection-item";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { addItemsToCollection } from "@/services/collections/collection-items/add-item-to-collection";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";
import type { RouteContext } from "@/types/next/route-context";

const addRestaurantsSchema = z.object({
  restaurantIds: z.array(z.string().uuid()).min(1, "At least one restaurant ID is required")
});

type AddRestaurantsBody = z.infer<typeof addRestaurantsSchema>;

type AddRestaurantsResponse = {
  success: true;
  data: CollectionItem[];
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest, context: RouteContext): Promise<NextResponse<AddRestaurantsResponse>> => {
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
        message: "You are not authorized to modify this collection"
      });
    }

    const body = await req.json();

    const validationResult = addRestaurantsSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: AddRestaurantsBody = validationResult.data;

    const collectionItems = await addItemsToCollection({
      collectionId,
      restaurantIds: validatedData.restaurantIds
    });

    const response: AddRestaurantsResponse = {
      success: true,
      data: collectionItems
    };

    return NextResponse.json(response, { status: 201 });
  })
  .build();
