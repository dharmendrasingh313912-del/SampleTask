import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/shadcn/cn";

type ReviewRestaurantWidgetProps = ComponentPropsWithoutRef<"div">;

function ReviewRestaurantWidget({ children, className, ...props }: ReviewRestaurantWidgetProps) {
  return (
    <div className={cn("flex flex-row gap-6 rounded p-6 shadow-[0_0_10px_rgba(0,0,0,0.1)]", className)} {...props}>
      {children}
    </div>
  );
}

export { ReviewRestaurantWidget, type ReviewRestaurantWidgetProps };
