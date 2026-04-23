import type { ComponentPropsWithoutRef } from "react";
import { Button } from "@/components/atoms/button/button";
import { cn } from "@/utils/shadcn/cn";

type SeeAllButtonProps = ComponentPropsWithoutRef<typeof Button>;

export function SeeAllButton({ className, ...props }: SeeAllButtonProps) {
  return (
    <Button
      variant="link"
      size="sm"
      className={cn("self-start px-0 text-sm font-bold text-sky-800", className)}
      {...props}
    >
      See all
    </Button>
  );
}
