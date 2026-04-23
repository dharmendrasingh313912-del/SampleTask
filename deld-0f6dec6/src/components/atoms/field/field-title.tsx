import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type FieldTitleProps = ComponentProps<"div">;

function FieldTitle(props: FieldTitleProps) {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

export { FieldTitle, type FieldTitleProps };
