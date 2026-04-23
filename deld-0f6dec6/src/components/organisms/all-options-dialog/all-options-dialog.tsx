"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";
import { AllOptionsDialogContent } from "./all-options-dialog-content";

type AllOptionsDialogProps<T extends string> = {
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  options: readonly { id: T; label: string }[];
  selectedOptions: T[];
  onApply: (selected: T[]) => void;
  columns: number;
  "data-testid"?: string;
};

function AllOptionsDialog<T extends string>(props: AllOptionsDialogProps<T>) {
  const { children, open, onOpenChange, options, selectedOptions, onApply, columns, "data-testid": dataTestId } = props;

  const getInitialSelections = () => new Set(selectedOptions);
  const [temporarySelections, setTemporarySelections] = useState<Set<T>>(getInitialSelections);

  useEffect(() => {
    if (open) {
      setTemporarySelections(getInitialSelections());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleToggle = (id: T, checked: boolean) => {
    setTemporarySelections((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  const handleApply = () => {
    onApply(Array.from(temporarySelections));
    onOpenChange(false);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setTemporarySelections(new Set(selectedOptions));
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {children}
      <DialogContent
        className="w-auto p-10 sm:max-w-[calc(100%-4rem)] [&>button]:top-[40px] [&>button]:right-[40px]"
        data-testid={dataTestId}
      >
        <DialogTitle className="sr-only">Filter Options</DialogTitle>
        <AllOptionsDialogContent
          options={options}
          temporarySelections={temporarySelections}
          onToggle={handleToggle}
          onApply={handleApply}
          columns={columns}
        />
      </DialogContent>
    </Dialog>
  );
}

export { AllOptionsDialog, type AllOptionsDialogProps };
