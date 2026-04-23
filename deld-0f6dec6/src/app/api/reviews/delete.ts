import { NextResponse } from "next/server";
import { z } from "zod";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { NotFoundException } from "@/server/exceptions/not-found-exception";
import { UnauthorizedException } from "@/server/exceptions/unauthorized-exception";
import { deleteReview } from "@/services/reviews/delete-review";
import { findReviewById } from "@/services/reviews/find-review-by-id";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";

const deleteReviewSchema = z.object({
  reviewId: z.string().min(1, "Review ID is required")
});

type DeleteReviewBody = z.infer<typeof deleteReviewSchema>;

type DeleteReviewResponse = {
  success: true;
};

export const DELETE = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest): Promise<NextResponse<DeleteReviewResponse>> => {
    const user: User = req.meta.user;

    const { searchParams } = new URL(req.url);
    const reviewId = searchParams.get("reviewId");

    const body = {
      reviewId
    };

    const validationResult = deleteReviewSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request parameters",
        details: validationResult.error.issues
      });
    }

    const validatedData: DeleteReviewBody = validationResult.data;

    const existingReview = await findReviewById(validatedData.reviewId);

    if (!existingReview) {
      throw new NotFoundException({
        message: "Review not found"
      });
    }

    if (existingReview.user.id !== user.id) {
      throw new UnauthorizedException({
        message: "You are not authorized to delete this review"
      });
    }

    await deleteReview(validatedData.reviewId);

    const response: DeleteReviewResponse = {
      success: true
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
