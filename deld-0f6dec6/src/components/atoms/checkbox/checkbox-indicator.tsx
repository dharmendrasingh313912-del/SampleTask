"use client";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/shadcn/cn";

type CheckboxIndicatorProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Indicator>;

function CheckboxIndicator(props: CheckboxIndicatorProps) {
  const { className, ...rest } = props;

  return (
    <CheckboxPrimitive.Indicator
      data-slot="checkbox-indicator"
      className={cn("grid place-content-center text-current transition-none", className)}
      {...rest}
    >
      <CheckIcon className="size-3.5" />
    </CheckboxPrimitive.Indicator>
  );
}

export { CheckboxIndicator, type CheckboxIndicatorProps };
