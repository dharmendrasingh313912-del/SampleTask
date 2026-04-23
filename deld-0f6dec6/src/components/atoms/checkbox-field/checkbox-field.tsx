import type { ReactNode } from "react";
import { Checkbox } from "@/components/atoms/checkbox/checkbox";
import { CheckboxIndicator } from "@/components/atoms/checkbox/checkbox-indicator";

type CheckboxFieldProps = {
  id: string;
  label: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  "data-testid"?: string;
};

export function CheckboxField({ id, label, checked, onCheckedChange, "data-testid": dataTestId }: CheckboxFieldProps) {
  return (
    <div className="flex flex-row items-center gap-2">
      <Checkbox id={id} className="size-5" checked={checked} onCheckedChange={onCheckedChange} data-testid={dataTestId}>
        <CheckboxIndicator />
      </Checkbox>
      <label
        htmlFor={id}
        className={`cursor-pointer truncate text-sm select-none ${checked ? "font-semibold" : "font-medium"}`}
      >
        {label}
      </label>
    </div>
  );
}
