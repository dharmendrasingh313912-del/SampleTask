import type { ComponentPropsWithoutRef } from "react";
import { Skeleton } from "@/components/atoms/skeleton/skeleton";
import { cn } from "@/utils/shadcn/cn";

type RatingWidgetStarsFallbackProps = ComponentPropsWithoutRef<"div"> & {
  size?: "base" | "large";
};

function RatingWidgetStarsFallback({ size = "base", className, ...props }: RatingWidgetStarsFallbackProps) {
  const starSize = size === "large" ? "h-8 w-8" : "h-5 w-5";
  const starGap = size === "large" ? "gap-1" : "gap-0.5";

  return (
    <div className={cn("flex", starGap, className)} {...props}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Skeleton key={index} className={cn(starSize, "rounded-sm")} />
      ))}
    </div>
  );
}

export { RatingWidgetStarsFallback, type RatingWidgetStarsFallbackProps };
