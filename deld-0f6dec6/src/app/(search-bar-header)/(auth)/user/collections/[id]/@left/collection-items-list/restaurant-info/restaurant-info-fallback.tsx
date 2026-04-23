import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type RestaurantInfoFallbackProps = ComponentProps<"div">;

function RestaurantInfoFallback({ className, ...rest }: RestaurantInfoFallbackProps) {
  return (
    <div
      className={cn("flex flex-row justify-between gap-3", className)}
      data-testid="restaurant-info-fallback"
      {...rest}
    >
      <div className="flex flex-row gap-3">
        <div className="size-[90px] shrink-0 animate-pulse rounded-lg bg-gray-200" />

        <div className="flex flex-col">
          <div className="mb-1.5 flex h-[18px] w-48 items-center">
            <div className="h-full w-full animate-pulse rounded bg-gray-200" />
          </div>

          <div className="mb-1.5 flex h-5 w-32 items-center">
            <div className="h-full w-full animate-pulse rounded bg-gray-200" />
          </div>

          <div className="mb-1.5 flex h-4.5 w-40 items-center">
            <div className="h-full w-full animate-pulse rounded bg-gray-200" />
          </div>

          <div className="flex h-4.5 w-36 items-center">
            <div className="h-full w-full animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      </div>

      <div className="size-[30px] animate-pulse rounded bg-gray-200" />
    </div>
  );
}

export { RestaurantInfoFallback };
