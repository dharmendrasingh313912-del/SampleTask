import { Button } from "@/components/atoms/button/button";
import { CheckboxField } from "@/components/atoms/checkbox-field/checkbox-field";

type AllOptionsDialogContentProps<T extends string> = {
  options: readonly { id: T; label: string }[];
  temporarySelections: Set<T>;
  onToggle: (id: T, checked: boolean) => void;
  onApply: () => void;
  columns: number;
};

function AllOptionsDialogContent<T extends string>(props: AllOptionsDialogContentProps<T>) {
  const { options, temporarySelections, onToggle, onApply, columns } = props;

  return (
    <div className="flex flex-col gap-6">
      <div
        className="mt-8 grid h-[428px] auto-rows-min items-start gap-x-4 gap-y-2 overflow-y-auto"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(auto, 212px))`
        }}
      >
        {options.map((option) => (
          <CheckboxField
            key={option.id}
            id={option.id}
            label={option.label}
            checked={temporarySelections.has(option.id)}
            onCheckedChange={(checked) => onToggle(option.id, checked)}
            data-testid={`all-options-${option.id}`}
          />
        ))}
      </div>

      <div className="flex flex-row justify-end">
        <Button variant="primary" size="xl" onClick={onApply} data-testid="all-options-search-button">
          Search
        </Button>
      </div>
    </div>
  );
}

export { AllOptionsDialogContent, type AllOptionsDialogContentProps };
