"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, MouseEvent } from "react";
import { cn } from "@/utils/shadcn/cn";

const pillVariants = cva(
  "text-foreground border-border hover:bg-accent flex cursor-pointer flex-row items-center gap-2 rounded-full border transition-colors duration-300",
  {
    variants: {
      size: {
        small: "px-[11px] py-[7px] text-xs font-bold",
        large: "px-[19px] py-[9px] text-base font-semibold"
      },
      active: {
        true: "border-ring-input bg-sky-100 hover:bg-sky-100",
        false: ""
      }
    },
    defaultVariants: {
      size: "small",
      active: false
    }
  }
);

type PillProps = ComponentProps<"button"> &
  VariantProps<typeof pillVariants> & {
    asChild?: boolean;
    onChange?: (active: boolean) => void;
  };

function Pill(props: PillProps) {
  const { className, size, active, onChange, asChild = false, ...rest } = props;
  const Comp = asChild ? Slot : "button";

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onChange?.(!active);
    rest.onClick?.(event);
  };

  return <Comp className={cn(pillVariants({ size, active, className }))} onClick={handleClick} {...rest} />;
}

export { Pill, type PillProps, pillVariants };
