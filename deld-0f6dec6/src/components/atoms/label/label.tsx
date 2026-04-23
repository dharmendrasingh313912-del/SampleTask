"use client";

import * as LabelPrimitive from "@radix-ui/react-label";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type LabelProps = ComponentProps<typeof LabelPrimitive.Root>;

function Label(props: LabelProps) {
  const { className, ...rest } = props;

  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

export { Label, type LabelProps };
