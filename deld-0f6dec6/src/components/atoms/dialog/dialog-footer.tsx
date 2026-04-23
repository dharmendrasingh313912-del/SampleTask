import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type DialogFooterProps = ComponentProps<"div">;

function DialogFooter(props: DialogFooterProps) {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...rest}
    />
  );
}

export { DialogFooter, type DialogFooterProps };
