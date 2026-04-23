"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";
import { createUnimplementedProxy } from "@/utils/unimplemented-proxy/create-unimplemented-proxy";

type AuthDialog = "login" | "signup" | null;

type AuthDialogContextValue = {
  openDialog: AuthDialog;
  openLogin: () => void;
  openSignUp: () => void;
  closeDialog: () => void;
  setOpenDialog: (dialog: AuthDialog) => void;
};

const AuthDialogContext = createContext<AuthDialogContextValue>(
  createUnimplementedProxy("AuthDialogContext must be used within AuthDialogProvider")
);

type AuthDialogProviderProps = {
  children: ReactNode;
};

function AuthDialogProvider({ children }: AuthDialogProviderProps) {
  const [openDialog, setOpenDialog] = useState<AuthDialog>(null);

  const openLogin = () => {
    setOpenDialog("login");
  };

  const openSignUp = () => {
    setOpenDialog("signup");
  };

  const closeDialog = () => {
    setOpenDialog(null);
  };

  const value: AuthDialogContextValue = {
    openDialog,
    openLogin,
    openSignUp,
    closeDialog,
    setOpenDialog
  };

  return <AuthDialogContext.Provider value={value}>{children}</AuthDialogContext.Provider>;
}

function useAuthDialog(): AuthDialogContextValue {
  return useContext(AuthDialogContext);
}

export { AuthDialogProvider, useAuthDialog };
