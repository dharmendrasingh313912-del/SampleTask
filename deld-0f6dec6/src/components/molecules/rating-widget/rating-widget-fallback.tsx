import { Skeleton } from "@/components/atoms/skeleton/skeleton";
import { RatingWidgetStarsFallback } from "./stars/rating-widget-stars-fallback";

function RatingWidgetFallback() {
  return (
    <div className="flex items-center gap-2">
      <RatingWidgetStarsFallback />
      <div className="flex h-5 w-[120px] items-center">
        <Skeleton className="h-[70%] w-full" />
      </div>
    </div>
  );
}

export { RatingWidgetFallback };
