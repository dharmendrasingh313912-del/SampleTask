import { NextResponse } from "next/server";
import { z } from "zod";
import type { Collection } from "@/models/collections/collection";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { UnprocessableContentException } from "@/server/exceptions/unprocessable-content-exception";
import { addItemsToCollection } from "@/services/collections/collection-items/add-item-to-collection";
import { createCollection } from "@/services/collections/collections/create-collection";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";

const createCollectionSchema = z.object({
  name: z.string().min(1, "Collection name is required").max(100, "Collection name must be at most 100 characters"),
  restaurantIds: z.array(z.string().uuid()).optional()
});

type CreateCollectionBody = z.infer<typeof createCollectionSchema>;

type CreateCollectionResponse = {
  success: true;
  data: Collection;
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest): Promise<NextResponse<CreateCollectionResponse>> => {
    const user: User = req.meta.user;

    const body = await req.json();

    const validationResult = createCollectionSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: CreateCollectionBody = validationResult.data;

    const collectionId = await createCollection({
      userId: user.id,
      name: validatedData.name
    });

    if (!collectionId) {
      throw new UnprocessableContentException({
        message: "A collection with this name already exists",
        details: {
          code: "DUPLICATE_NAME",
          field: "name",
          message: "A collection with this name already exists"
        }
      });
    }

    if (validatedData.restaurantIds && validatedData.restaurantIds.length > 0) {
      await addItemsToCollection({
        collectionId,
        restaurantIds: validatedData.restaurantIds
      });
    }

    const collection = await findCollectionById(collectionId);

    if (!collection) {
      throw new UnprocessableContentException({
        message: "Failed to retrieve created collection"
      });
    }

    const response: CreateCollectionResponse = {
      success: true,
      data: collection
    };

    return NextResponse.json(response, { status: 201 });
  })
  .build();
