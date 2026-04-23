import type { ComponentPropsWithoutRef } from "react";
import { Suspense } from "react";
import { RatingWidgetStars } from "@/components/molecules/rating-widget/stars/rating-widget-stars";
import { cn } from "@/utils/shadcn/cn";
import { RatingDistribution, RatingDistributionFallback } from "./rating-distribution/rating-distribution";

type OverallRatingProps = ComponentPropsWithoutRef<"div"> & {
  rating: number;
  reviewsCount: number;
  restaurantId: string;
};

async function OverallRating({ className, rating, reviewsCount, restaurantId, ...props }: OverallRatingProps) {
  return (
    <div className={cn("mb-4 flex flex-row gap-16", className)} data-testid="overall-rating-section" {...props}>
      <div className="flex flex-col pt-10">
        <p className="mb-2 text-sm font-extrabold">Overall rating</p>
        <RatingWidgetStars
          rating={rating}
          reviewsAvailable={reviewsCount > 0}
          size="large"
          className="mb-1"
          data-testid="overall-rating-stars"
        />
        <p className="text-secondary-foreground text-base font-medium" data-testid="reviews-count">
          {reviewsCount} reviews
        </p>
      </div>
      <Suspense fallback={<RatingDistributionFallback />}>
        <RatingDistribution restaurantId={restaurantId} />
      </Suspense>
    </div>
  );
}

export { OverallRating, type OverallRatingProps };
