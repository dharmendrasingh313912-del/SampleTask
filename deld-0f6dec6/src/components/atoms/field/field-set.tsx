import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type FieldSetProps = ComponentProps<"fieldset">;

function FieldSet(props: FieldSetProps) {
  const { className, ...rest } = props;

  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-6",
        "has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      )}
      {...rest}
    />
  );
}

export { FieldSet, type FieldSetProps };
