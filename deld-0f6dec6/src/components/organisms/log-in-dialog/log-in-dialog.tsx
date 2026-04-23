"use client";

import type { ReactNode } from "react";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { LogInForm } from "./log-in-form/log-in-form";

type LogInDialogProps = {
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSwitchToSignUp: () => void;
};

function LogInDialog(props: LogInDialogProps) {
  const { children, open, onOpenChange, onSwitchToSignUp } = props;

  const handleClose = () => onOpenChange(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {children}
      <DialogContent
        className="w-[400px] overflow-hidden p-0 [&>button]:top-[40px] [&>button]:right-[40px]"
        data-testid="login-dialog"
        aria-describedby={undefined}
      >
        <LogInForm onSuccess={handleClose} onSwitchToSignUp={onSwitchToSignUp} />
      </DialogContent>
    </Dialog>
  );
}

export { LogInDialog, type LogInDialogProps };
