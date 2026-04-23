"use client";

import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { CircleIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type RadioGroupItemProps = ComponentProps<typeof RadioGroupPrimitive.Item>;

function RadioGroupItem(props: RadioGroupItemProps) {
  const { className, id, ...rest } = props;

  return (
    <label htmlFor={id} className="group relative inline-flex cursor-pointer items-center justify-center">
      <div className="bg-ring-input/0 pointer-events-none absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors group-hover:bg-sky-300/25" />
      <RadioGroupPrimitive.Item
        id={id}
        data-slot="radio-group-item"
        className={cn(
          "peer border-border dark:bg-input/30 data-[state=checked]:border-ring-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive group-hover:border-foreground relative size-5 shrink-0 cursor-pointer rounded-full border transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...rest}
      >
        <RadioGroupPrimitive.Indicator
          data-slot="radio-group-indicator"
          className="relative flex items-center justify-center"
        >
          <CircleIcon className="fill-ring-input absolute top-1/2 left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2" />
        </RadioGroupPrimitive.Indicator>
      </RadioGroupPrimitive.Item>
    </label>
  );
}

export { RadioGroupItem, type RadioGroupItemProps };
