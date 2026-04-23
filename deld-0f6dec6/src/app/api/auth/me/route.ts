import { NextResponse } from "next/server";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";

type MeResponse = {
  success: true;
  data: {
    user: User | null;
  };
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest): Promise<NextResponse<MeResponse>> => {
    const user: User = req.meta.user;

    const response: MeResponse = {
      success: true,
      data: {
        user
      }
    };

    return NextResponse.json(response);
  })
  .build();
