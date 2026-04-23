import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";
import { RatingWidgetStars } from "./stars/rating-widget-stars";

const ratingWidgetVariants = cva(
  "flex items-center [&_[data-text]]:font-medium [&_[data-reviews-text]]:font-semibold",
  {
    variants: {
      size: {
        small: "gap-[6px] [&_[data-text]]:text-sm [&_[data-reviews-text]]:text-sm",
        base: "gap-2 [&_[data-text]]:text-sm [&_[data-reviews-text]]:text-sm",
        large:
          "gap-4 [&_[data-text]]:text-base [&_[data-text]]:font-bold [&_[data-reviews-text]]:text-base [&_[data-reviews-text]]:font-bold"
      },
      variant: {
        light: "[&_[data-text]]:text-white [&_[data-reviews-text]]:text-white",
        dark: "[&_[data-reviews-text]]:text-secondary-foreground"
      }
    },
    defaultVariants: {
      size: "base",
      variant: "dark"
    }
  }
);

type RatingWidgetProps = ComponentProps<"div"> &
  VariantProps<typeof ratingWidgetVariants> & {
    rating: number;
    reviewsCount: number;
    averageScore?: boolean;
  };

function RatingWidget(props: RatingWidgetProps) {
  const { rating, reviewsCount, size = "base", variant = "dark", averageScore = true, className, ...rest } = props;

  // Clamp rating between 1 and 5
  const clampedRating: number = Math.max(1, Math.min(5, rating));

  return (
    <div className={cn(ratingWidgetVariants({ size, variant }), className)} {...rest}>
      <RatingWidgetStars rating={rating} reviewsAvailable={reviewsCount > 0} size={size || "base"} />
      <span data-text>
        {averageScore && reviewsCount > 0 && <strong>{clampedRating.toFixed(1)}</strong>}{" "}
        <span data-reviews-text>
          ({reviewsCount.toLocaleString()} {reviewsCount === 1 ? "review" : "reviews"})
        </span>
      </span>
    </div>
  );
}

export { RatingWidget, type RatingWidgetProps };
