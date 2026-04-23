import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type CardActionProps = ComponentProps<"div">;

function CardAction(props: CardActionProps) {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...rest}
    />
  );
}

export { CardAction, type CardActionProps };
