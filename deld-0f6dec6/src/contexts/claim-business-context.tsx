"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useReducer } from "react";
import { createUnimplementedProxy } from "@/utils/unimplemented-proxy/create-unimplemented-proxy";

enum ClaimBusinessStep {
  BusinessName = "business-name",
  Email = "email",
  Categories = "categories",
  Address = "address",
  CreateAccount = "create-account"
}

type AddBusinessNameStep = {
  step: ClaimBusinessStep.BusinessName;
  businessName: string;
};

type AddEmailStep = {
  step: ClaimBusinessStep.Email;
  businessName: string;
  email: string;
};

type AddCategoriesStep = {
  step: ClaimBusinessStep.Categories;
  businessName: string;
  email: string;
  categories: string[];
};

type AddAddressStep = {
  step: ClaimBusinessStep.Address;
  businessName: string;
  email: string;
  categories: string[];
  address?: {
    address?: string;
    aptSuiteOther?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
};

type CreateAccountStep = {
  step: ClaimBusinessStep.CreateAccount;
  businessName: string;
  email: string;
  categories: string[];
  address?: {
    address?: string;
    aptSuiteOther?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
};

type ClaimBusinessFormData =
  | AddBusinessNameStep
  | AddEmailStep
  | AddCategoriesStep
  | AddAddressStep
  | CreateAccountStep;

type ClaimBusinessContextValue =
  | {
      step: ClaimBusinessStep.BusinessName;
      formData: AddBusinessNameStep;
      updateBusinessName: (name: string) => void;
      goToNextStep: () => void;
    }
  | {
      step: ClaimBusinessStep.Email;
      formData: AddEmailStep;
      updateEmail: (email: string) => void;
      goToNextStep: (email: string) => void;
      goBack: () => void;
    }
  | {
      step: ClaimBusinessStep.Categories;
      formData: AddCategoriesStep;
      updateCategories: (categories: string[]) => void;
      goToNextStep: () => void;
      goBack: () => void;
    }
  | {
      step: ClaimBusinessStep.Address;
      formData: AddAddressStep;
      updateAddress: (address: {
        address?: string;
        aptSuiteOther?: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
      }) => void;
      goToNextStep: (address: {
        address?: string;
        aptSuiteOther?: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
      }) => void;
      goBack: () => void;
    }
  | {
      step: ClaimBusinessStep.CreateAccount;
      formData: CreateAccountStep;
      goBack: () => void;
    };

const ClaimBusinessContext = createContext<ClaimBusinessContextValue>(
  createUnimplementedProxy("ClaimBusinessContext must be used within ClaimBusinessProvider")
);

type ClaimBusinessProviderProps = {
  children: ReactNode;
};

type AddressData = {
  address?: string;
  aptSuiteOther?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
};

type ClaimBusinessAction =
  | { type: "UPDATE_BUSINESS_NAME"; payload: string }
  | { type: "NEXT_FROM_BUSINESS_NAME" }
  | { type: "UPDATE_EMAIL"; payload: string }
  | { type: "NEXT_FROM_EMAIL"; payload: string }
  | { type: "BACK_FROM_EMAIL" }
  | { type: "UPDATE_CATEGORIES"; payload: string[] }
  | { type: "NEXT_FROM_CATEGORIES" }
  | { type: "BACK_FROM_CATEGORIES" }
  | { type: "UPDATE_ADDRESS"; payload: AddressData }
  | { type: "NEXT_FROM_ADDRESS"; payload: AddressData }
  | { type: "BACK_FROM_ADDRESS" }
  | { type: "BACK_FROM_CREATE_ACCOUNT" };

function claimBusinessReducer(state: ClaimBusinessFormData, action: ClaimBusinessAction): ClaimBusinessFormData {
  switch (action.type) {
    case "UPDATE_BUSINESS_NAME":
      if (state.step !== ClaimBusinessStep.BusinessName) return state;
      return { ...state, businessName: action.payload };

    case "NEXT_FROM_BUSINESS_NAME":
      if (state.step !== ClaimBusinessStep.BusinessName) return state;
      return {
        step: ClaimBusinessStep.Email,
        businessName: state.businessName,
        email: ""
      };

    case "UPDATE_EMAIL":
      if (state.step !== ClaimBusinessStep.Email) return state;
      return { ...state, email: action.payload };

    case "NEXT_FROM_EMAIL":
      if (state.step !== ClaimBusinessStep.Email) return state;
      return {
        step: ClaimBusinessStep.Categories,
        businessName: state.businessName,
        email: action.payload,
        categories: []
      };

    case "BACK_FROM_EMAIL":
      if (state.step !== ClaimBusinessStep.Email) return state;
      return {
        step: ClaimBusinessStep.BusinessName,
        businessName: state.businessName
      };

    case "UPDATE_CATEGORIES":
      if (state.step !== ClaimBusinessStep.Categories) return state;
      return { ...state, categories: action.payload };

    case "NEXT_FROM_CATEGORIES":
      if (state.step !== ClaimBusinessStep.Categories) return state;
      return {
        step: ClaimBusinessStep.Address,
        businessName: state.businessName,
        email: state.email,
        categories: state.categories
      };

    case "BACK_FROM_CATEGORIES":
      if (state.step !== ClaimBusinessStep.Categories) return state;
      return {
        step: ClaimBusinessStep.Email,
        businessName: state.businessName,
        email: state.email
      };

    case "UPDATE_ADDRESS":
      if (state.step !== ClaimBusinessStep.Address) return state;
      return { ...state, address: action.payload };

    case "NEXT_FROM_ADDRESS":
      if (state.step !== ClaimBusinessStep.Address) return state;
      return {
        step: ClaimBusinessStep.CreateAccount,
        businessName: state.businessName,
        email: state.email,
        categories: state.categories,
        address: action.payload
      };

    case "BACK_FROM_ADDRESS":
      if (state.step !== ClaimBusinessStep.Address) return state;
      return {
        step: ClaimBusinessStep.Categories,
        businessName: state.businessName,
        email: state.email,
        categories: state.categories
      };

    case "BACK_FROM_CREATE_ACCOUNT":
      if (state.step !== ClaimBusinessStep.CreateAccount) return state;
      return {
        step: ClaimBusinessStep.Address,
        businessName: state.businessName,
        email: state.email,
        categories: state.categories,
        address: state.address
      };

    default:
      return state;
  }
}

function ClaimBusinessProvider(props: ClaimBusinessProviderProps) {
  const { children } = props;
  const [formData, dispatch] = useReducer(claimBusinessReducer, {
    step: ClaimBusinessStep.BusinessName,
    businessName: ""
  });

  const updateBusinessName = (businessName: string) => {
    dispatch({ type: "UPDATE_BUSINESS_NAME", payload: businessName });
  };

  const goToNextStepFromBusinessName = () => {
    dispatch({ type: "NEXT_FROM_BUSINESS_NAME" });
  };

  const goToNextStepFromEmail = (email: string) => {
    dispatch({ type: "NEXT_FROM_EMAIL", payload: email });
  };

  const updateEmail = (email: string) => {
    dispatch({ type: "UPDATE_EMAIL", payload: email });
  };

  const goBackFromEmail = () => {
    dispatch({ type: "BACK_FROM_EMAIL" });
  };

  const goToNextStepFromCategories = () => {
    dispatch({ type: "NEXT_FROM_CATEGORIES" });
  };

  const goBackFromCategories = () => {
    dispatch({ type: "BACK_FROM_CATEGORIES" });
  };

  const goBackFromAddress = () => {
    dispatch({ type: "BACK_FROM_ADDRESS" });
  };

  const updateCategories = (categories: string[]) => {
    dispatch({ type: "UPDATE_CATEGORIES", payload: categories });
  };

  const updateAddress = (address: AddressData) => {
    dispatch({ type: "UPDATE_ADDRESS", payload: address });
  };

  const goToNextStepFromAddress = (address: AddressData) => {
    dispatch({ type: "NEXT_FROM_ADDRESS", payload: address });
  };

  const goBackFromCreateAccount = () => {
    dispatch({ type: "BACK_FROM_CREATE_ACCOUNT" });
  };

  let value: ClaimBusinessContextValue;

  switch (formData.step) {
    case ClaimBusinessStep.BusinessName:
      value = {
        step: ClaimBusinessStep.BusinessName,
        formData,
        updateBusinessName,
        goToNextStep: goToNextStepFromBusinessName
      };
      break;
    case ClaimBusinessStep.Email:
      value = {
        step: ClaimBusinessStep.Email,
        formData,
        updateEmail,
        goToNextStep: goToNextStepFromEmail,
        goBack: goBackFromEmail
      };
      break;
    case ClaimBusinessStep.Categories:
      value = {
        step: ClaimBusinessStep.Categories,
        formData,
        updateCategories,
        goToNextStep: goToNextStepFromCategories,
        goBack: goBackFromCategories
      };
      break;
    case ClaimBusinessStep.Address:
      value = {
        step: ClaimBusinessStep.Address,
        formData,
        updateAddress,
        goToNextStep: goToNextStepFromAddress,
        goBack: goBackFromAddress
      };
      break;
    case ClaimBusinessStep.CreateAccount:
      value = {
        step: ClaimBusinessStep.CreateAccount,
        formData,
        goBack: goBackFromCreateAccount
      };
      break;
  }

  return <ClaimBusinessContext.Provider value={value}>{children}</ClaimBusinessContext.Provider>;
}

function useClaimBusiness(): ClaimBusinessContextValue {
  return useContext(ClaimBusinessContext);
}

export { ClaimBusinessProvider, ClaimBusinessStep, useClaimBusiness };
