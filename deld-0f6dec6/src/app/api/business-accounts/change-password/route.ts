import { NextRequest, NextResponse } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { changePassword } from "@/services/business-accounts/change-password";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { type ChangePasswordSchema, changePasswordSchema } from "@/validation/change-password-schema";

type ChangePasswordBody = ChangePasswordSchema;

type ChangePasswordResponse = {
  success: true;
};

export const PUT = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<ChangePasswordResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const body = await request.json();

    const validationResult = changePasswordSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: ChangePasswordBody = validationResult.data;

    const result = await changePassword({
      businessAccountId: businessAccount.id,
      currentPassword: validatedData.currentPassword,
      newPassword: validatedData.newPassword
    });

    if (!result.success) {
      throw new BadRequestException({
        message: result.error || "Failed to change password"
      });
    }

    const response: ChangePasswordResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
