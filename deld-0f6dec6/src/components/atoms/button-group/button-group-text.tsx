import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type ButtonGroupTextProps = ComponentProps<"div"> & {
  asChild?: boolean;
};

function ButtonGroupText(props: ButtonGroupTextProps) {
  const { className, asChild = false, ...rest } = props;
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      className={cn(
        "bg-muted flex items-center gap-2 rounded-md border px-4 text-sm font-medium shadow-xs [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...rest}
    />
  );
}

export { ButtonGroupText, type ButtonGroupTextProps };
