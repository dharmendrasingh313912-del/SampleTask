import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/shadcn/cn";

type BarProps = ComponentPropsWithoutRef<"div"> & {
  stars: number;
  percentage: number;
};

function getColorForStars(stars: number): string {
  switch (stars) {
    case 5:
      return "bg-red-500";
    case 4:
      return "bg-orange-500";
    case 3:
      return "bg-orange-400";
    case 2:
      return "bg-yellow-500";
    case 1:
      return "bg-yellow-400";
    default:
      return "bg-gray-500";
  }
}

function Bar({ className, stars, percentage, ...props }: BarProps) {
  const color = getColorForStars(stars);

  return (
    <div className={cn("flex flex-row items-center", className)} {...props}>
      <span className="w-[85px] text-center text-sm font-medium" data-testid={`rating-bar-${stars}-label`}>
        {stars} {stars === 1 ? "star" : "stars"}
      </span>
      <div className="relative h-2.5 flex-1 overflow-hidden rounded-[5px] bg-gray-200">
        <div
          className={cn("absolute inset-0 rounded-[5px]", color)}
          style={{ width: `${percentage}%` }}
          data-testid={`rating-bar-${stars}-progress`}
        />
      </div>
    </div>
  );
}

type BarFallbackProps = ComponentPropsWithoutRef<"div">;

function BarFallback({ className, ...props }: BarFallbackProps) {
  return (
    <div className={cn("flex flex-row items-center", className)} {...props}>
      <div className="flex h-5 w-[85px] items-center justify-center">
        <div className="h-4 w-[40px] animate-pulse rounded bg-gray-200" />
      </div>
      <div className="relative h-2.5 flex-1 animate-pulse overflow-hidden rounded-[5px] bg-gray-200" />
    </div>
  );
}

export { Bar, BarFallback, type BarFallbackProps, type BarProps };
