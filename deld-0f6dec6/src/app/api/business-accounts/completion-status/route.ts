import { NextRequest, NextResponse } from "next/server";
import type { CompletionStatus } from "@/models/business-accounts/completion-status";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { getCompletionStatus } from "@/services/business-accounts/get-completion-status";

type GetCompletionStatusResponse = {
  success: true;
  data: {
    completionStatus: CompletionStatus;
  };
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (_request: NextRequest): Promise<NextResponse<GetCompletionStatusResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const completionStatus = await getCompletionStatus(businessAccount.id);

    const response: GetCompletionStatusResponse = {
      success: true,
      data: {
        completionStatus
      }
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
