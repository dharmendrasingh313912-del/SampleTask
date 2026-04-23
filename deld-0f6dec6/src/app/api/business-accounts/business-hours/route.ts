import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { BusinessHours } from "@/models/business-hours/business-hours";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { createBusinessHours } from "@/services/business-accounts/business-hours/create-business-hours";
import { getBusinessHoursByBusinessAccountId } from "@/services/business-accounts/business-hours/get-business-hours-by-business-account-id";
import { updateBusinessHours } from "@/services/business-accounts/business-hours/update-business-hours";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { businessHoursDataSchema } from "@/validation/business-hours-schema";

const createBusinessHoursSchema = z.object({
  hours: businessHoursDataSchema
});

const updateBusinessHoursSchema = z.object({
  hours: businessHoursDataSchema
});

type CreateBusinessHoursBody = z.infer<typeof createBusinessHoursSchema>;
type UpdateBusinessHoursBody = z.infer<typeof updateBusinessHoursSchema>;

type GetBusinessHoursResponse = {
  success: true;
  data: {
    businessHours: BusinessHours;
  };
};

type CreateBusinessHoursResponse = {
  success: true;
  data: {
    businessHours: BusinessHours;
  };
};

type UpdateBusinessHoursResponse = {
  success: true;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (_request: NextRequest): Promise<NextResponse<GetBusinessHoursResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const businessHours = await getBusinessHoursByBusinessAccountId(businessAccount.id);

    if (!businessHours) {
      throw new NotFoundException({
        message: "Business hours not found"
      });
    }

    const response: GetBusinessHoursResponse = {
      success: true,
      data: {
        businessHours
      }
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<CreateBusinessHoursResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const body = await request.json();

    const validationResult = createBusinessHoursSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: CreateBusinessHoursBody = validationResult.data;

    const businessHours = await createBusinessHours({
      businessAccountId: businessAccount.id,
      hours: validatedData.hours
    });

    const response: CreateBusinessHoursResponse = {
      success: true,
      data: {
        businessHours
      }
    };

    return NextResponse.json(response, { status: 201 });
  })
  .build();

export const PUT = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<UpdateBusinessHoursResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const body = await request.json();

    const validationResult = updateBusinessHoursSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: UpdateBusinessHoursBody = validationResult.data;

    await updateBusinessHours({
      businessAccountId: businessAccount.id,
      hours: validatedData.hours
    });

    const response: UpdateBusinessHoursResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
