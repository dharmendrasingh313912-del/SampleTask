import { Skeleton } from "@/components/atoms/skeleton/skeleton";
import { RatingWidgetFallback } from "../rating-widget/rating-widget-fallback";

function RestaurantCardFallback() {
  return (
    <article className="flex gap-4 rounded-lg bg-white p-4" data-testid="restaurant-card-skeleton">
      {/* Image Skeleton */}
      <Skeleton className="h-[168px] w-[168px] flex-shrink-0 rounded-lg" />

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col">
        {/* Title */}
        <div className="mb-1 flex h-7 w-[200px] items-center">
          <Skeleton className="h-[71%] w-full" />
        </div>

        {/* Reviews Widget */}
        <div className="mb-2">
          <RatingWidgetFallback />
        </div>

        {/* Info Line */}
        <div className="mb-2 flex h-5 w-[240px] items-center">
          <Skeleton className="h-[70%] w-full" />
        </div>

        {/* Chips */}
        <div className="mt-auto flex gap-2">
          <div className="flex h-7.5 w-[80px] items-center">
            <Skeleton className="h-[75%] w-full rounded-full" />
          </div>
          <div className="flex h-7.5 w-[100px] items-center">
            <Skeleton className="h-[75%] w-full rounded-full" />
          </div>
          <div className="flex h-7.5 w-[90px] items-center">
            <Skeleton className="h-[75%] w-full rounded-full" />
          </div>
        </div>
      </div>
    </article>
  );
}

export { RestaurantCardFallback };
