import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/shadcn/cn";

type RestaurantInfoFallbackProps = ComponentPropsWithoutRef<"div"> & {
  size?: "base" | "large";
  cuisine?: boolean;
  location?: boolean;
};

export function RestaurantInfoFallback(props: RestaurantInfoFallbackProps) {
  const { size = "base", cuisine, location, className, ...rest } = props;

  return (
    <div className={cn("flex flex-row gap-3", className)} data-testid="restaurant-info-fallback" {...rest}>
      <div
        className={cn(
          "shrink-0 animate-pulse bg-gray-200",
          size === "base" ? "size-10 rounded-[3px]" : "size-16 rounded-[8px]"
        )}
      />

      <div className="flex flex-col">
        <div className="mb-1 flex h-4 w-48 items-center">
          <div className="h-full w-full animate-pulse rounded bg-gray-200" />
        </div>
        {cuisine && (
          <div className="flex h-4 w-32 items-center">
            <div className="h-[75%] w-full animate-pulse rounded bg-gray-200" />
          </div>
        )}
        {location && (
          <div className="flex h-4 w-32 items-center">
            <div className="h-[75%] w-[75%] animate-pulse rounded bg-gray-200" />
          </div>
        )}
      </div>
    </div>
  );
}
