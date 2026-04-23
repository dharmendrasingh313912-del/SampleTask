import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type FieldDescriptionProps = ComponentProps<"p">;

function FieldDescription(props: FieldDescriptionProps) {
  const { className, ...rest } = props;

  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-muted-foreground text-sm leading-normal font-normal group-has-[[data-orientation=horizontal]]/field:text-balance",
        "last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-violet-400",
        className
      )}
      {...rest}
    />
  );
}

export { FieldDescription, type FieldDescriptionProps };
