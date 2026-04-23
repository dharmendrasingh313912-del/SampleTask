import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { cn } from "@/utils/shadcn/cn";

const starsContainerVariants = cva("flex", {
  variants: {
    size: {
      small: "gap-0.5",
      base: "gap-0.5",
      large: "gap-1"
    }
  },
  defaultVariants: {
    size: "base"
  }
});

type StarsContainerProps = ComponentPropsWithoutRef<"div"> & VariantProps<typeof starsContainerVariants>;

function StarsContainer({ size = "base", className, style, children, ...props }: StarsContainerProps) {
  return (
    <div
      className={cn(starsContainerVariants({ size }), className)}
      style={
        {
          ...style,
          "--empty-star-color": "rgba(200, 201, 202, 0.48)"
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  );
}

export { StarsContainer, type StarsContainerProps };
