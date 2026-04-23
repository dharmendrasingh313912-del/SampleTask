"use client";

import type { ReactNode } from "react";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { SignUpDialogContent } from "./sign-up-dialog-content";
import { SignUpDialogProvider } from "./sign-up-dialog-context";

type SignUpDialogProps = {
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSwitchToLogin: () => void;
};

function SignUpDialog(props: SignUpDialogProps) {
  const { children, open, onOpenChange, onSwitchToLogin } = props;

  const handleClose = () => onOpenChange(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {children}
      <DialogContent
        className="w-[400px] overflow-hidden p-0 [&>button]:top-[40px] [&>button]:right-[40px]"
        data-testid="signup-dialog"
        aria-describedby={undefined}
      >
        <SignUpDialogProvider>
          <SignUpDialogContent onClose={handleClose} onSwitchToLogin={onSwitchToLogin} />
        </SignUpDialogProvider>
      </DialogContent>
    </Dialog>
  );
}

export { SignUpDialog, type SignUpDialogProps };
