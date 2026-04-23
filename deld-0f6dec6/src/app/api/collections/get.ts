import { NextResponse } from "next/server";
import type { Collection } from "@/models/collections/collection";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { searchUserCollections } from "@/services/collections/collections/search-user-collections";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";

type ListCollectionsData = {
  collections: Collection[];
};

type ListCollectionsResponse = {
  success: true;
  data: ListCollectionsData;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest): Promise<NextResponse<ListCollectionsResponse>> => {
    const user: User = req.meta.user;

    const collections = await searchUserCollections(user.id);

    const response: ListCollectionsResponse = {
      success: true,
      data: { collections }
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
