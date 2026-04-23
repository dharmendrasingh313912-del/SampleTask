import { NextRequest, NextResponse } from "next/server";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { updateBusinessAccountCategories } from "@/services/business-accounts/update-business-account-categories";
import { type UpdateCategoriesSchema, updateCategoriesSchema } from "@/validation/categories-schema";

type UpdateCategoriesBody = UpdateCategoriesSchema;

type UpdateCategoriesResponse = {
  success: true;
};

export const PUT = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<UpdateCategoriesResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const body = await request.json();

    const validationResult = updateCategoriesSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: UpdateCategoriesBody = validationResult.data;

    await updateBusinessAccountCategories({
      businessAccountId: businessAccount.id,
      categories: validatedData.categories
    });

    const response: UpdateCategoriesResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
