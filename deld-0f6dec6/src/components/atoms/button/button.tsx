import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";
import { Spinner } from "../spinner/spinner";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all duration-short data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 aria-invalid:border-destructive cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 font-bold data-disabled:bg-gray-300 data-disabled:text-gray-400 [&_[role=status]]:stroke-secondary-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-gray-200 font-semibold data-disabled:text-gray-400 [&_[role=status]]:stroke-secondary-foreground",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 font-semibold [&_[role=status]]:stroke-white",
        outline:
          "border bg-background hover:bg-gray-50 hover:text-accent-foreground font-semibold data-disabled:text-gray-400 [&_[role=status]]:stroke-foreground/70",
        ghost:
          "hover:bg-accent hover:text-accent-foreground font-semibold data-disabled:text-gray-400 [&_[role=status]]:stroke-foreground/70",
        link: "underline-offset-4 decoration-current hover:underline data-disabled:text-gray-400 [&_[role=status]]:stroke-foreground/70"
      },
      size: {
        sm: "h-8 rounded-md gap-1.5 px-2 has-[>svg]:px-1.5 text-sm [&_[role=status]]:size-5",
        md: "h-9 px-3 py-2 has-[>svg]:px-2.5 text-sm [&_[role=status]]:size-5",
        lg: "h-10 rounded-lg px-3.5 has-[>svg]:px-3 text-sm [&_[role=status]]:size-6",
        xl: "h-11 rounded-lg px-4 leading-6 has-[>svg]:px-3.5 text-base [&_[role=status]]:size-7",
        "icon-sm": "size-8 [&_[role=status]]:size-4",
        "icon-md": "size-9 [&_[role=status]]:size-4",
        "icon-lg": "size-10 [&_[role=status]]:size-5"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    loading?: boolean;
  };

function Button(props: ButtonProps) {
  const { className, variant, size, asChild = false, loading, disabled, children, ...rest } = props;
  const Comp = asChild ? Slot : "button";
  const isIconButton = size?.startsWith("icon-");

  const isDisabled = loading || disabled;

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={isDisabled}
      data-disabled={isDisabled || undefined}
      {...rest}
    >
      <Slottable>{children}</Slottable>

      {loading && (
        <span className="absolute inset-0 flex items-center justify-center" data-role="status-overlay">
          <Spinner strokeWidth={isIconButton ? 3 : 2} />
        </span>
      )}
    </Comp>
  );
}

export { Button, type ButtonProps, buttonVariants };
