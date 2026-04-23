import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type DialogHeaderProps = ComponentProps<"div">;

function DialogHeader(props: DialogHeaderProps) {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...rest}
    />
  );
}

export { DialogHeader, type DialogHeaderProps };
