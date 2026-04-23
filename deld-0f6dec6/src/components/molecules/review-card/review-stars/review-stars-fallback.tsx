import type { ComponentPropsWithoutRef } from "react";
import { RatingWidgetStarsFallback } from "@/components/molecules/rating-widget/stars/rating-widget-stars-fallback";
import { cn } from "@/utils/shadcn/cn";

function ReviewStarsFallback(props: ComponentPropsWithoutRef<"div">) {
  const { className, ...rest } = props;

  return (
    <div className={cn("mb-3 flex flex-row gap-2", className)} {...rest}>
      <RatingWidgetStarsFallback size="base" />
      <div className="flex h-5 w-20 items-center">
        <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}

export { ReviewStarsFallback };
