import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type AlertIconProps = ComponentProps<"div">;

function AlertIcon(props: AlertIconProps) {
  const { className, ...rest } = props;

  return <div data-slot="alert-icon" className={cn("size-6 flex-shrink-0", className)} {...rest} />;
}

export { AlertIcon, type AlertIconProps };
