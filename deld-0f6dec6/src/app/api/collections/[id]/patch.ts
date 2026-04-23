import { NextResponse } from "next/server";
import { z } from "zod";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import { renameCollection } from "@/services/collections/collections/rename-collection";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";
import type { RouteContext } from "@/types/next/route-context";

const renameCollectionSchema = z.object({
  name: z.string().min(1, "Collection name is required").max(100, "Collection name must be at most 100 characters")
});

type RenameCollectionBody = z.infer<typeof renameCollectionSchema>;

type RenameCollectionResponse = {
  success: true;
};

export const PATCH = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest, context: RouteContext): Promise<NextResponse<RenameCollectionResponse>> => {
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

    const validationResult = renameCollectionSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: RenameCollectionBody = validationResult.data;

    await renameCollection({
      collectionId,
      newName: validatedData.name
    });

    const response: RenameCollectionResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
