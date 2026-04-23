import type { ComponentProps } from "react";
import { RatingWidgetStars } from "@/components/molecules/rating-widget/stars/rating-widget-stars";
import { cn } from "@/utils/shadcn/cn";

type ReviewStarsProps = ComponentProps<"div"> & {
  rating: number;
  date: Date;
};

function ReviewStars(props: ReviewStarsProps) {
  const { rating, date, className, ...rest } = props;

  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  return (
    <div className={cn("flex flex-row gap-2", className)} {...rest}>
      <RatingWidgetStars rating={rating} reviewsAvailable={true} size="base" />
      <span className="text-secondary-foreground text-sm font-medium">{formattedDate}</span>
    </div>
  );
}

export { ReviewStars, type ReviewStarsProps };
