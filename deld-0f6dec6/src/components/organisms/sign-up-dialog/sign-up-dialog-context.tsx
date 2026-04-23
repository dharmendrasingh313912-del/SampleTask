"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";
import { createUnimplementedProxy } from "@/utils/unimplemented-proxy/create-unimplemented-proxy";

type SignUpFormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

type SignUpFormState =
  | { stage: "initial"; data: null }
  | { stage: "name-provided"; data: { firstName: string; lastName: string } }
  | { stage: "complete"; data: SignUpFormData };

type SignUpDialogContextValue = {
  formState: SignUpFormState;
  setNameData: (data: { firstName: string; lastName: string }) => SignUpFormState;
  setCredentialsData: (data: { email: string; password: string }) => SignUpFormState;
  resetFormData: () => void;
};

const SignUpDialogContext = createContext<SignUpDialogContextValue>(
  createUnimplementedProxy("SignUpDialogContext must be used within SignUpDialogProvider")
);

type SignUpDialogProviderProps = {
  children: ReactNode;
};

function SignUpDialogProvider(props: SignUpDialogProviderProps) {
  const { children } = props;
  const [formState, setFormState] = useState<SignUpFormState>({
    stage: "initial",
    data: null
  });

  const setNameData = (data: { firstName: string; lastName: string }): SignUpFormState => {
    const newState: SignUpFormState = {
      stage: "name-provided",
      data
    };
    setFormState(newState);
    return newState;
  };

  const setCredentialsData = (data: { email: string; password: string }): SignUpFormState => {
    let newState: SignUpFormState;

    setFormState((prev) => {
      if (prev.stage !== "name-provided") {
        throw new Error("Cannot set credentials before name data is provided");
      }

      newState = {
        stage: "complete",
        data: {
          ...prev.data,
          ...data
        }
      };

      return newState;
    });

    return newState!;
  };

  const resetFormData = () => {
    setFormState({ stage: "initial", data: null });
  };

  const value: SignUpDialogContextValue = {
    formState,
    setNameData,
    setCredentialsData,
    resetFormData
  };

  return <SignUpDialogContext.Provider value={value}>{children}</SignUpDialogContext.Provider>;
}

function useSignUpDialogContext(): SignUpDialogContextValue {
  return useContext(SignUpDialogContext);
}

export { SignUpDialogProvider, type SignUpFormData, useSignUpDialogContext };
