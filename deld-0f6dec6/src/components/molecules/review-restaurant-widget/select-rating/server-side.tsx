import type { ComponentPropsWithoutRef } from "react";
import type { Review } from "@/models/reviews/review";
import { findReviewByRestaurant } from "@/services/reviews/find-review-by-restaurant";
import { ClientSideSelectRating } from "./client-side";

type ServerSideSelectRatingProps = ComponentPropsWithoutRef<"div"> & {
  restaurantId: string;
  restaurantName: string;
  userId: string;
};

export async function ServerSideSelectRating({
  restaurantId,
  restaurantName,
  userId,
  className,
  ...props
}: ServerSideSelectRatingProps) {
  const review: Review | null = await findReviewByRestaurant.cached(restaurantId, userId);

  const linkText = review !== null ? `Edit your review of ${restaurantName}` : `Start your review of ${restaurantName}`;
  const linkHref = review !== null ? `/editreview/${review.id}` : `/addreview/${restaurantId}`;
  const initialRating = review?.rating ?? 0;

  return (
    <ClientSideSelectRating
      restaurantName={restaurantName}
      initialRating={initialRating}
      linkHref={linkHref}
      linkText={linkText}
      className={className}
      {...props}
    />
  );
}
