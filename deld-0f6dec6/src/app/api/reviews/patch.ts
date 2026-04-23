import { NextResponse } from "next/server";
import { z } from "zod";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { editReview } from "@/services/reviews/edit-review";
import { findReviewById } from "@/services/reviews/find-review-by-id";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];

const editReviewSchema = z.object({
  reviewId: z.string().min(1, "Review ID is required"),
  rating: z.number().min(1, "Rating must be at least 1").max(5, "Rating must be at most 5"),
  reviewText: z
    .string()
    .min(1, "Review text is required")
    .refine((val) => val.trim().length >= 85, {
      message: "Review must be at least 85 characters"
    }),
  existingPhotos: z.array(z.string()).default([]),
  newPhotos: z
    .array(
      z.instanceof(File).refine((file) => ALLOWED_IMAGE_TYPES.includes(file.type), {
        message: "File must be an image (JPEG, PNG, WebP, GIF)"
      })
    )
    .default([])
});

type EditReviewBody = z.infer<typeof editReviewSchema>;

type EditReviewResponse = {
  success: true;
};

export const PATCH = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest): Promise<NextResponse<EditReviewResponse>> => {
    const user: User = req.meta.user;

    const formData = await req.formData();

    const reviewId = formData.get("reviewId");
    const rating = formData.get("rating");
    const reviewText = formData.get("reviewText");
    const existingPhotos = formData.getAll("existingPhotos");
    const newPhotos = formData.getAll("newPhotos");

    const body = {
      reviewId,
      rating: rating ? Number(rating) : undefined,
      reviewText,
      existingPhotos,
      newPhotos
    };

    const validationResult = editReviewSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request body",
        details: validationResult.error.issues
      });
    }

    const validatedData: EditReviewBody = validationResult.data;

    const existingReview = await findReviewById(validatedData.reviewId);

    if (!existingReview) {
      throw new NotFoundException({
        message: "Review not found"
      });
    }

    if (existingReview.user.id !== user.id) {
      throw new UnauthorizedException({
        message: "You are not authorized to edit this review"
      });
    }

    await editReview({
      reviewId: validatedData.reviewId,
      rating: validatedData.rating,
      reviewText: validatedData.reviewText,
      existingPhotos: validatedData.existingPhotos,
      photos: validatedData.newPhotos
    });

    const response: EditReviewResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
