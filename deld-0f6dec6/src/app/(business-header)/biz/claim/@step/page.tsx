"use client";

import { notFound } from "next/navigation";
import { AddressStep } from "@/components/organisms/claim-business-steps/address-step/address-step";
import { BusinessNameStep } from "@/components/organisms/claim-business-steps/business-name-step/business-name-step";
import { CategoriesStep } from "@/components/organisms/claim-business-steps/categories-step/categories-step";
import { CreateAccountStep } from "@/components/organisms/claim-business-steps/create-account-step/create-account-step";
import { EmailStep } from "@/components/organisms/claim-business-steps/email-step/email-step";
import { ClaimBusinessStep, useClaimBusiness } from "@/contexts/claim-business-context";

function StepPage() {
  const context = useClaimBusiness();

  if (context.step === ClaimBusinessStep.BusinessName) {
    return <BusinessNameStep />;
  }

  if (context.step === ClaimBusinessStep.Email) {
    return <EmailStep />;
  }

  if (context.step === ClaimBusinessStep.Categories) {
    return <CategoriesStep />;
  }

  if (context.step === ClaimBusinessStep.Address) {
    return <AddressStep />;
  }

  if (context.step === ClaimBusinessStep.CreateAccount) {
    return <CreateAccountStep />;
  }
  return notFound();
}

export default StepPage;
