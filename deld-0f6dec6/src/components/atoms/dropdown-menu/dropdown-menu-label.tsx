"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type DropdownMenuLabelProps = ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean;
};

function DropdownMenuLabel(props: DropdownMenuLabelProps) {
  const { className, inset, ...rest } = props;

  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn("font-secondary text-foreground px-2 py-1.5 text-base font-semibold data-[inset]:pl-8", className)}
      {...rest}
    />
  );
}

export { DropdownMenuLabel, type DropdownMenuLabelProps };
