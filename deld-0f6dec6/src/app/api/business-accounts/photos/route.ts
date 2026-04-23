import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { BusinessPhotos } from "@/models/business-photos/business-photos";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import { createBusinessPhotos } from "@/services/business-accounts/photos/create-business-photos";
import { getBusinessPhotosByBusinessAccountId } from "@/services/business-accounts/photos/get-business-photos-by-business-account-id";
import { updateBusinessPhotos } from "@/services/business-accounts/photos/update-business-photos";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];

const filePhotoSchema = z.instanceof(File).refine((file) => ALLOWED_IMAGE_TYPES.includes(file.type), {
  message: "File must be an image (JPEG, PNG, WebP, GIF)"
});

const createBusinessPhotosSchema = z.object({
  photos: z
    .array(filePhotoSchema)
    .min(1, { message: "At least one photo is required" })
    .max(4, { message: "Maximum 4 photos allowed" })
});

const updateBusinessPhotosSchema = z.object({
  photos: z
    .array(filePhotoSchema)
    .min(1, { message: "At least one photo is required" })
    .max(4, { message: "Maximum 4 photos allowed" })
});

type CreateBusinessPhotosBody = z.infer<typeof createBusinessPhotosSchema>;
type UpdateBusinessPhotosBody = z.infer<typeof updateBusinessPhotosSchema>;

type GetBusinessPhotosResponse = {
  success: true;
  data: {
    businessPhotos: BusinessPhotos;
  };
};

type CreateBusinessPhotosResponse = {
  success: true;
  data: {
    businessPhotos: BusinessPhotos;
  };
};

type UpdateBusinessPhotosResponse = {
  success: true;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (_request: NextRequest): Promise<NextResponse<GetBusinessPhotosResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const businessPhotos = await getBusinessPhotosByBusinessAccountId(businessAccount.id);

    if (!businessPhotos) {
      throw new NotFoundException({
        message: "Business photos not found"
      });
    }

    const response: GetBusinessPhotosResponse = {
      success: true,
      data: {
        businessPhotos
      }
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<CreateBusinessPhotosResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const formData = await request.formData();
    const photos = formData.getAll("photos");

    const body = {
      photos
    };

    const validationResult = createBusinessPhotosSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: CreateBusinessPhotosBody = validationResult.data;

    const businessPhotos = await createBusinessPhotos({
      businessAccountId: businessAccount.id,
      photos: validatedData.photos
    });

    const response: CreateBusinessPhotosResponse = {
      success: true,
      data: {
        businessPhotos
      }
    };

    return NextResponse.json(response, { status: 201 });
  })
  .build();

export const PUT = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (request: NextRequest): Promise<NextResponse<UpdateBusinessPhotosResponse>> => {
    const businessAccount = await checkBusinessSession();

    if (!businessAccount) {
      throw new UnauthorizedException({
        message: "Business account not authenticated"
      });
    }

    const formData = await request.formData();
    const photos = formData.getAll("photos");

    const body = {
      photos
    };

    const validationResult = updateBusinessPhotosSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: UpdateBusinessPhotosBody = validationResult.data;

    await updateBusinessPhotos({
      businessAccountId: businessAccount.id,
      photos: validatedData.photos
    });

    const response: UpdateBusinessPhotosResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
