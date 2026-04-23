import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type SkeletonProps = ComponentProps<"div">;

function Skeleton(props: SkeletonProps) {
  const { className, ...rest } = props;

  return <div data-slot="skeleton" className={cn("bg-accent animate-pulse rounded-md", className)} {...rest} />;
}

export { Skeleton, type SkeletonProps };
