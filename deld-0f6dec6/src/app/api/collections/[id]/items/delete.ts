import { NextResponse } from "next/server";
import { z } from "zod";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { removeItemsFromCollection } from "@/services/collections/collection-items/remove-item-from-collection";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";
import type { RouteContext } from "@/types/next/route-context";

const removeRestaurantsSchema = z.object({
  restaurantIds: z.array(z.string().uuid()).min(1, "At least one restaurant ID is required")
});

type RemoveRestaurantsBody = z.infer<typeof removeRestaurantsSchema>;

type RemoveRestaurantsResponse = {
  success: true;
};

export const DELETE = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest, context: RouteContext): Promise<NextResponse<RemoveRestaurantsResponse>> => {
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

    const validationResult = removeRestaurantsSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: RemoveRestaurantsBody = validationResult.data;

    await removeItemsFromCollection({
      collectionId,
      restaurantIds: validatedData.restaurantIds
    });

    const response: RemoveRestaurantsResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
