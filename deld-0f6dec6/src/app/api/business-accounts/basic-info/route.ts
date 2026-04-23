import { NextRequest, NextResponse } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { updateBusinessAccountBasicInfo } from "@/services/business-accounts/update-business-account-basic-info";
import { type UpdateBasicInfoSchema, updateBasicInfoSchema } from "@/validation/basic-info-schema";

type UpdateBasicInfoBody = UpdateBasicInfoSchema;

type UpdateBasicInfoResponse = {
  success: true;
};

export const PUT = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<UpdateBasicInfoResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const body = await request.json();

    const validationResult = updateBasicInfoSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: UpdateBasicInfoBody = validationResult.data;

    await updateBusinessAccountBasicInfo({
      businessAccountId: businessAccount.id,
      businessName: validatedData.businessName,
      phone: validatedData.phone || null,
      website: validatedData.website || null,
      menuLink: validatedData.menuLink || null
    });

    const response: UpdateBasicInfoResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
