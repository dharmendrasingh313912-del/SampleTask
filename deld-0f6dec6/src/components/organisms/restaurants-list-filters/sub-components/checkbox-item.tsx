import type { ComponentPropsWithoutRef } from "react";
import { CheckboxField } from "@/components/atoms/checkbox-field/checkbox-field";

type CheckboxItemProps = ComponentPropsWithoutRef<typeof CheckboxField> & {
  time?: string;
};

export function CheckboxItem({ time, label, ...props }: CheckboxItemProps) {
  const labelWithTime =
    time ?
      <>
        {label}
        <span className="text-secondary-foreground"> {time}</span>
      </>
    : label;

  return <CheckboxField label={labelWithTime} {...props} />;
}
