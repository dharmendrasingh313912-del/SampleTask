import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type CardProps = ComponentProps<"div">;

function Card(props: CardProps) {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="card"
      className={cn("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm", className)}
      {...rest}
    />
  );
}

export { Card, type CardProps };
