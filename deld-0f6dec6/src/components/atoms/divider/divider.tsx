import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type DividerProps = ComponentProps<"div">;

function Divider(props: DividerProps) {
  const { className, ...rest } = props;

  return <div className={cn("border-divider w-full border-b-[1px]", className)} {...rest} />;
}

export { Divider, type DividerProps };
