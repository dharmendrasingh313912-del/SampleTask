import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type CardContentProps = ComponentProps<"div">;

function CardContent(props: CardContentProps) {
  const { className, ...rest } = props;

  return <div data-slot="card-content" className={cn("px-6", className)} {...rest} />;
}

export { CardContent, type CardContentProps };
