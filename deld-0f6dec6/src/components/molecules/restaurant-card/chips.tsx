import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type ChipsProps = ComponentProps<"div"> & {
  tags: string[];
};

function Chips(props: ChipsProps) {
  const { tags, className, ...rest } = props;

  return (
    <div
      className={cn(
        "[&>span]:border-border [&>span]:bg-background flex gap-2 [&>span]:cursor-pointer [&>span]:rounded-full [&>span]:border [&>span]:px-[11px] [&>span]:py-[7px] [&>span]:text-xs [&>span]:font-bold [&>span]:transition-colors [&>span]:duration-200 [&>span]:hover:bg-gray-100",
        className
      )}
      {...rest}
    >
      {tags.map((tag: string, index: number) => (
        <span key={index}>{tag}</span>
      ))}
    </div>
  );
}

export { Chips, type ChipsProps };
