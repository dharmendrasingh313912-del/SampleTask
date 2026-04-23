import { Slot } from "@radix-ui/react-slot";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/utils/shadcn/cn";

type AmenityItemIconProps = {
  asChild?: boolean;
  children: ReactNode;
};

function AmenityItemIcon({ asChild, children }: AmenityItemIconProps) {
  const Comp = asChild ? Slot : "div";
  return <Comp className="size-6 shrink-0 [&>svg]:size-6">{children}</Comp>;
}

type AmenityItemTextProps = {
  asChild?: boolean;
  children: ReactNode;
};

function AmenityItemText({ asChild, children }: AmenityItemTextProps) {
  const Comp = asChild ? Slot : "span";
  return <Comp className="text-base font-bold">{children}</Comp>;
}

type AmenityItemProps = ComponentPropsWithoutRef<"div"> & {
  asChild?: boolean;
  icon: ReactNode;
  text: ReactNode;
};

function AmenityItem({ asChild, icon, text, className, ...props }: AmenityItemProps) {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp className={cn("flex h-10 w-1/2 flex-row items-center gap-4 px-2", className)} {...props}>
      <AmenityItemIcon>{icon}</AmenityItemIcon>
      <AmenityItemText>{text}</AmenityItemText>
    </Comp>
  );
}

export {
  AmenityItem,
  AmenityItemIcon,
  type AmenityItemIconProps,
  type AmenityItemProps,
  AmenityItemText,
  type AmenityItemTextProps
};
