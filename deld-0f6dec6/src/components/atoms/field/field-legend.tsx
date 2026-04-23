import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

interface FieldLegendProps extends ComponentProps<"legend"> {
  variant?: "legend" | "label";
}

function FieldLegend(props: FieldLegendProps) {
  const { className, variant = "legend", ...rest } = props;

  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn("mb-3 font-medium", "data-[variant=legend]:text-base", "data-[variant=label]:text-sm", className)}
      {...rest}
    />
  );
}

export { FieldLegend, type FieldLegendProps };
