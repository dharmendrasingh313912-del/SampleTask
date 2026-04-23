import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type CardFooterProps = ComponentProps<"div">;

function CardFooter(props: CardFooterProps) {
  const { className, ...rest } = props;

  return <div data-slot="card-footer" className={cn("flex items-center px-6 [.border-t]:pt-6", className)} {...rest} />;
}

export { CardFooter, type CardFooterProps };
