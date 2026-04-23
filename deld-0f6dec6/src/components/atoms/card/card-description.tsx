import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type CardDescriptionProps = ComponentProps<"div">;

function CardDescription(props: CardDescriptionProps) {
  const { className, ...rest } = props;

  return <div data-slot="card-description" className={cn("text-muted-foreground text-sm", className)} {...rest} />;
}

export { CardDescription, type CardDescriptionProps };
