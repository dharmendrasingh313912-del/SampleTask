import { NextResponse } from "next/server";
import { z } from "zod";
import type { Review } from "@/models/reviews/review";
import type { User } from "@/models/users/user";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { authMiddleware } from "@/server/api/middlewares/auth-middleware";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { BadRequestException } from "@/server/exceptions/bad-request-exception";
import { findReviewByRestaurant } from "@/services/reviews/find-review-by-restaurant";
import type { AuthenticatedRequest } from "@/types/next/authenticated-request";

const findReviewSchema = z.object({
  restaurantId: z.string().min(1, "Restaurant ID is required")
});

type FindReviewBody = z.infer<typeof findReviewSchema>;

type FindReviewData = {
  review: Review | null;
};

type FindReviewResponse = {
  success: true;
  data: FindReviewData;
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(authMiddleware)
  .apply(async (req: AuthenticatedRequest): Promise<NextResponse<FindReviewResponse>> => {
    const user: User = req.meta.user;

    const { searchParams } = new URL(req.url);
    const restaurantId = searchParams.get("restaurantId");

    const body = {
      restaurantId
    };

    const validationResult = findReviewSchema.safeParse(body);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: "Invalid request parameters",
        details: validationResult.error.issues
      });
    }

    const validatedData: FindReviewBody = validationResult.data;

    const review = await findReviewByRestaurant(validatedData.restaurantId, user.id);

    const response: FindReviewResponse = {
      success: true,
      data: {
        review: review ?? null
      }
    };

    return NextResponse.json(response, { status: 200 });
  })
  .build();
