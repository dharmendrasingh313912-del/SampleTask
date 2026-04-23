import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type AlertContentProps = ComponentProps<"div">;

function AlertContent(props: AlertContentProps) {
  const { className, ...rest } = props;

  return <div className={cn("flex-1 text-base font-normal", className)} {...rest} />;
}

export { AlertContent, type AlertContentProps };
