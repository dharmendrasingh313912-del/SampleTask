import type { ComponentProps } from "react";
import { Separator } from "@/components/atoms/separator/separator";
import { cn } from "@/utils/shadcn/cn";

type ButtonGroupSeparatorProps = ComponentProps<typeof Separator>;

function ButtonGroupSeparator(props: ButtonGroupSeparatorProps) {
  const { className, orientation = "vertical", ...rest } = props;

  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn("bg-input relative !m-0 self-stretch data-[orientation=vertical]:h-auto", className)}
      {...rest}
    />
  );
}

export { ButtonGroupSeparator, type ButtonGroupSeparatorProps };
