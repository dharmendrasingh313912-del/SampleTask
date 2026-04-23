import { Loader2Icon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type SpinnerProps = ComponentProps<"svg">;

function Spinner(props: SpinnerProps) {
  const { className, ...rest } = props;

  return <Loader2Icon role="status" aria-label="Loading" className={cn("size-4 animate-spin", className)} {...rest} />;
}

export { Spinner, type SpinnerProps };
