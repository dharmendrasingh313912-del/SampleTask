import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type FieldGroupProps = ComponentProps<"div">;

function FieldGroup(props: FieldGroupProps) {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-3.5 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4",
        className
      )}
      {...rest}
    />
  );
}

export { FieldGroup, type FieldGroupProps };
