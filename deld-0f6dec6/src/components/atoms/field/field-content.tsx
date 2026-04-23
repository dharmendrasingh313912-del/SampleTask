import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type FieldContentProps = ComponentProps<"div">;

function FieldContent(props: FieldContentProps) {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="field-content"
      className={cn("group/field-content flex flex-1 flex-col gap-1.5 leading-snug", className)}
      {...rest}
    />
  );
}

export { FieldContent, type FieldContentProps };
