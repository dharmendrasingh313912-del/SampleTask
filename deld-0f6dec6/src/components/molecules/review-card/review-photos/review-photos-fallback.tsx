import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/shadcn/cn";

type ReviewPhotosFallbackProps = ComponentPropsWithoutRef<"div"> & {
  count?: number;
};

function ReviewPhotosFallback(props: ReviewPhotosFallbackProps) {
  const { count = 4, className, ...rest } = props;

  if (count === 0) return null;

  return (
    <div className={cn("mt-6 flex flex-row gap-6", className)} {...rest}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="size-[174px] animate-pulse rounded bg-gray-200" />
      ))}
    </div>
  );
}

export { ReviewPhotosFallback, type ReviewPhotosFallbackProps };
