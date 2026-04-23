"use client";

import { useAuthDialog } from "@/contexts/auth-dialog-context";
import { Button } from "../../../atoms/button/button";
import { DialogTrigger } from "../../../atoms/dialog/dialog-trigger";
import { LogInDialog } from "../../log-in-dialog/log-in-dialog";
import { SignUpDialog } from "../../sign-up-dialog/sign-up-dialog";

function AuthButtons() {
  const { openDialog, openLogin, openSignUp, setOpenDialog } = useAuthDialog();

  return (
    <>
      <LogInDialog
        open={openDialog === "login"}
        onOpenChange={(open) => setOpenDialog(open ? "login" : null)}
        onSwitchToSignUp={openSignUp}
      >
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="xl"
            className="font-secondary px-4 font-semibold"
            data-testid="header-login-button"
          >
            Log In
          </Button>
        </DialogTrigger>
      </LogInDialog>
      <SignUpDialog
        open={openDialog === "signup"}
        onOpenChange={(open) => setOpenDialog(open ? "signup" : null)}
        onSwitchToLogin={openLogin}
      >
        <DialogTrigger asChild>
          <Button
            variant="primary"
            size="xl"
            className="font-secondary px-4 font-semibold"
            data-testid="header-signup-button"
          >
            Sign Up
          </Button>
        </DialogTrigger>
      </SignUpDialog>
    </>
  );
}

export { AuthButtons };
