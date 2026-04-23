"use client";

import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root>;

function RadioGroup(props: RadioGroupProps) {
  const { className, ...rest } = props;

  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("grid gap-3", className)} {...rest} />;
}

export { RadioGroup, type RadioGroupProps };
