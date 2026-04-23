import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";
import { Label } from "../label/label";

type FieldLabelProps = ComponentProps<typeof Label>;

function FieldLabel(props: FieldLabelProps) {
  const { className, ...rest } = props;

  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4",
        "has-data-[state=checked]:bg-primary/5 has-data-[state=checked]:border-primary dark:has-data-[state=checked]:bg-primary/10",
        className
      )}
      {...rest}
    />
  );
}

export { FieldLabel, type FieldLabelProps };
