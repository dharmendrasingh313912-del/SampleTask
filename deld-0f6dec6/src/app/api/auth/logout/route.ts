import { NextResponse } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { logout } from "@/services/auth/logout";

type LogoutResponse = {
  success: true;
  data: {
    wasLoggedIn: boolean;
  };
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (): Promise<NextResponse<LogoutResponse>> => {
    const wasLoggedIn = await logout();

    const response: LogoutResponse = {
      success: true,
      data: {
        wasLoggedIn
      }
    };

    return NextResponse.json(response);
  })
  .build();
