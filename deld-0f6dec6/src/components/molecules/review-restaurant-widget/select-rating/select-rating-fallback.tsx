import type { ComponentPropsWithoutRef } from "react";
import { Skeleton } from "@/components/atoms/skeleton/skeleton";
import { RatingWidgetStarsFallback } from "@/components/molecules/rating-widget/stars/rating-widget-stars-fallback";
import { SelectRatingContainer, SelectRatingRow } from "./sub-components";

type SelectRatingFallbackProps = ComponentPropsWithoutRef<"div">;

function SelectRatingFallback({ className, ...props }: SelectRatingFallbackProps) {
  return (
    <SelectRatingContainer className={className} {...props}>
      <SelectRatingRow>
        <RatingWidgetStarsFallback size="large" />
        <div className="flex h-5 w-[120px] items-center">
          <Skeleton className="h-[70%] w-full" />
        </div>
      </SelectRatingRow>
      <div className="flex h-5 w-[200px] items-center">
        <Skeleton className="h-[70%] w-full" />
      </div>
    </SelectRatingContainer>
  );
}

export { SelectRatingFallback, type SelectRatingFallbackProps };
