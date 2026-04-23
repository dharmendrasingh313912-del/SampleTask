import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type TagProps = ComponentProps<"span">;

function Tag({ className, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline h-5 cursor-default bg-neutral-100 px-1 py-0.5 text-center text-xs font-extrabold text-neutral-500 select-none",
        className
      )}
      {...props}
    />
  );
}

export { Tag, type TagProps };
