import { NextResponse } from "next/server";
import { z } from "zod";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { UnprocessableContentException } from "@/server/exceptions/unprocessable-content-exception";
import { createReview } from "@/services/reviews/create-review";
import { findReviewByRestaurant } from "@/services/reviews/find-review-by-restaurant";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];

const createReviewSchema = z.object({
  restaurantId: z.string().min(1, "Restaurant ID is required"),
  rating: z.number().min(1, "Rating must be at least 1").max(5, "Rating must be at most 5"),
  reviewText: z
    .string()
    .min(1, "Review text is required")
    .refine((val) => val.trim().length >= 85, {
      message: "Review must be at least 85 characters"
    }),
  photos: z
    .array(
      z.instanceof(File).refine((file) => ALLOWED_IMAGE_TYPES.includes(file.type), {
        message: "File must be an image (JPEG, PNG, WebP, GIF)"
      })
    )
    .default([])
});

type CreateReviewBody = z.infer<typeof createReviewSchema>;

type CreateReviewData = {
  reviewId: string;
};

type CreateReviewResponse = {
  success: true;
  data: CreateReviewData;
};

export const POST = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest): Promise<NextResponse<CreateReviewResponse>> => {
    const user: User = req.meta.user;

    const formData = await req.formData();

    const restaurantId = formData.get("restaurantId");
    const rating = formData.get("rating");
    const reviewText = formData.get("reviewText");
    const photos = formData.getAll("photos");

    const body = {
      restaurantId,
      rating: rating ? Number(rating) : undefined,
      reviewText,
      photos
    };

    const validationResult = createReviewSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: CreateReviewBody = validationResult.data;

    const existingReview = await findReviewByRestaurant(validatedData.restaurantId, user.id);

    if (existingReview) {
      throw new UnprocessableContentException({
        message: "You have already reviewed this restaurant, consider editing existing review"
      });
    }

    const reviewId = await createReview({
      ...validatedData,
      user
    });

    const response: CreateReviewResponse = {
      success: true,
      data: { reviewId }
    };

    return NextResponse.json(response, { status: 201 });
  })
  .build();
