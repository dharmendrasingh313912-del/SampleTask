"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type DropdownMenuItemProps = ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean;
  variant?: "default" | "destructive";
  loading?: boolean;
  selected?: boolean;
};

function DropdownMenuItem(props: DropdownMenuItemProps) {
  const { className, inset, variant = "default", loading = false, selected = false, ...rest } = props;

  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      data-selected={selected}
      disabled={loading}
      className={cn(
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground text-foreground relative flex h-10 cursor-pointer items-center gap-2 rounded-sm p-2 text-sm font-semibold outline-hidden select-none hover:bg-gray-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        selected && "bg-sky-100 text-sky-900 hover:bg-sky-100",
        loading && "cursor-wait opacity-50",
        className
      )}
      {...rest}
    />
  );
}

export { DropdownMenuItem, type DropdownMenuItemProps };
