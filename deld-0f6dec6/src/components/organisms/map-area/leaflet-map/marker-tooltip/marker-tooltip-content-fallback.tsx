import { Skeleton } from "../../../../atoms/skeleton/skeleton";
import { RatingWidgetFallback } from "../../../../molecules/rating-widget/rating-widget-fallback";

function MarkerTooltipContentFallback() {
  return (
    <>
      <Skeleton className="mb-1.5 h-[160px] w-[241px] rounded-lg" />

      <div className="mb-1.5 flex h-7 w-[70%] items-center">
        <Skeleton className="h-[64%] w-full" />
      </div>

      <RatingWidgetFallback />
    </>
  );
}

export { MarkerTooltipContentFallback };
