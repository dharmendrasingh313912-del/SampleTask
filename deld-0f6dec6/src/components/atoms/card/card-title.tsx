import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type CardTitleProps = ComponentProps<"div">;

function CardTitle(props: CardTitleProps) {
  const { className, ...rest } = props;

  return <div data-slot="card-title" className={cn("leading-none font-semibold", className)} {...rest} />;
}

export { CardTitle, type CardTitleProps };
