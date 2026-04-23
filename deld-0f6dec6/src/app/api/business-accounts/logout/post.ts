import { NextRequest, NextResponse } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { logoutBusinessAccount } from "@/services/business-accounts/logout-business-account";

type LogoutBusinessAccountResponse = {
  success: true;
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (_request: NextRequest): Promise<NextResponse<LogoutBusinessAccountResponse>> => {
    await logoutBusinessAccount();

    const response: LogoutBusinessAccountResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
