import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { Specialty } from "@/models/specialties/specialty";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { createSpecialty } from "@/services/business-accounts/specialties/create-specialty";
import { getSpecialtyByBusinessAccountId } from "@/services/business-accounts/specialties/get-specialty-by-business-account-id";
import { updateSpecialty } from "@/services/business-accounts/specialties/update-specialty";

const createSpecialtySchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, { message: "Description is required" })
    .min(15, { message: "Description must be at least 15 characters" })
});

const updateSpecialtySchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, { message: "Description is required" })
    .min(15, { message: "Description must be at least 15 characters" })
});

type CreateSpecialtyBody = z.infer<typeof createSpecialtySchema>;
type UpdateSpecialtyBody = z.infer<typeof updateSpecialtySchema>;

type GetSpecialtyResponse = {
  success: true;
  data: {
    specialty: Specialty;
  };
};

type CreateSpecialtyResponse = {
  success: true;
  data: {
    specialty: Specialty;
  };
};

type UpdateSpecialtyResponse = {
  success: true;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (_request: NextRequest): Promise<NextResponse<GetSpecialtyResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const specialty = await getSpecialtyByBusinessAccountId(businessAccount.id);

    if (!specialty) {
      throw new NotFoundException({
        message: "Specialty not found"
      });
    }

    const response: GetSpecialtyResponse = {
      success: true,
      data: {
        specialty
      }
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<CreateSpecialtyResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const body = await request.json();

    const validationResult = createSpecialtySchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: CreateSpecialtyBody = validationResult.data;

    const specialty = await createSpecialty({
      businessAccountId: businessAccount.id,
      description: validatedData.description
    });

    const response: CreateSpecialtyResponse = {
      success: true,
      data: {
        specialty
      }
    };

    return NextResponse.json(response, { status: 201 });
  })
  .build();

export const PUT = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<UpdateSpecialtyResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const body = await request.json();

    const validationResult = updateSpecialtySchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: UpdateSpecialtyBody = validationResult.data;

    await updateSpecialty({
      businessAccountId: businessAccount.id,
      description: validatedData.description
    });

    const response: UpdateSpecialtyResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
