import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/utils/shadcn/cn";
import { Separator } from "../separator/separator";

interface FieldSeparatorProps extends ComponentProps<"div"> {
  children?: ReactNode;
}

function FieldSeparator(props: FieldSeparatorProps) {
  const { children, className, ...rest } = props;

  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn("relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2", className)}
      {...rest}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span
          className="bg-background text-muted-foreground relative mx-auto block w-fit px-2"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  );
}

export { FieldSeparator, type FieldSeparatorProps };
