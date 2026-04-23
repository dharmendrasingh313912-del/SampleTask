import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/shadcn/cn";

function ReviewTextFallback(props: ComponentPropsWithoutRef<"div">) {
  const { className, ...rest } = props;

  return (
    <div className={cn("", className)} {...rest}>
      <div className="flex h-5 w-full items-center">
        <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
      </div>
      <div className="flex h-5 w-full items-center">
        <div className="h-[70%] w-[70%] animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}

export { ReviewTextFallback };
