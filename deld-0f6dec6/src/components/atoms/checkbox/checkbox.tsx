"use client";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/shadcn/cn";

type CheckboxProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;

function Checkbox(props: CheckboxProps) {
  const { className, id, ...rest } = props;

  return (
    <label htmlFor={id} className="group relative inline-flex cursor-pointer items-center justify-center">
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-500/0 transition-colors group-hover:bg-gray-500/10" />
      <CheckboxPrimitive.Root
        id={id}
        data-slot="checkbox"
        className={cn(
          "peer border-border dark:bg-input/30 data-[state=checked]:bg-ring-input data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-ring-input data-[state=checked]:border-ring-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive group-hover:border-foreground relative size-4 shrink-0 cursor-pointer rounded-[4px] border transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...rest}
      />
    </label>
  );
}

export { Checkbox, type CheckboxProps };
