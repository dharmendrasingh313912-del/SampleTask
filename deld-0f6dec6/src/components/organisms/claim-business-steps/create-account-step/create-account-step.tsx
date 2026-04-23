"use client";

import { useMutation } from "@tanstack/react-query";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Field } from "@/components/atoms/field/field";
import { Input } from "@/components/atoms/input/input";
import { Label } from "@/components/atoms/label/label";
import { BackButton } from "@/components/molecules/back-button/back-button";
import { TermsPrivacyText } from "@/components/molecules/terms-privacy-text/terms-privacy-text";
import { ClaimBusinessStep, useClaimBusiness } from "@/contexts/claim-business-context";
import { createBusinessAccountMutationOptions } from "@/mutations/business-accounts/create-business-account-mutation-options";
import { useCreateAccountStepForm } from "./use-create-account-step-form";

function CreateAccountStep() {
  const context = useClaimBusiness();
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useCreateAccountStepForm();

  const createBusinessAccountMutation = useMutation({
    ...createBusinessAccountMutationOptions(),
    onSuccess: () => {
      setServerError(null);
      router.push("/biz/dashboard/fill-in-details/business-hours");
    },
    onError: (error) => {
      setServerError(error instanceof Error ? error.message : "Failed to create business account");
    }
  });

  if (context.step !== ClaimBusinessStep.CreateAccount) {
    return null;
  }

  function onSubmit(data: { firstName: string; lastName: string; email: string; password: string }) {
    if (context.step === ClaimBusinessStep.CreateAccount) {
      createBusinessAccountMutation.mutate({
        businessName: context.formData.businessName,
        businessEmail: context.formData.email,
        categories: context.formData.categories,
        address: context.formData.address,
        firstName: data.firstName,
        lastName: data.lastName,
        accountEmail: data.email,
        password: data.password
      });
    }
  }

  return (
    <>
      <BackButton onClick={context.goBack} data-testid="create-account-step-back-button" />
      <h2 className="mb-2 text-4xl font-bold">Great! Now create your business account.</h2>
      <TermsPrivacyText align="left" />
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4" data-testid="create-account-form">
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <Label htmlFor="firstName">First Name</Label>
            <Input
              id="firstName"
              type="text"
              placeholder="Enter first name"
              autoComplete="given-name"
              aria-invalid={!!errors.firstName}
              maxLength={64}
              data-testid="first-name-input"
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="mt-2 text-sm text-red-600" data-testid="first-name-error">
                {errors.firstName.message}
              </p>
            )}
          </Field>

          <Field>
            <Label htmlFor="lastName">Last Name</Label>
            <Input
              id="lastName"
              type="text"
              placeholder="Enter last name"
              autoComplete="family-name"
              aria-invalid={!!errors.lastName}
              maxLength={64}
              data-testid="last-name-input"
              {...register("lastName")}
            />
            {errors.lastName && (
              <p className="mt-2 text-sm text-red-600" data-testid="last-name-error">
                {errors.lastName.message}
              </p>
            )}
          </Field>
        </div>

        <Field>
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter email address"
            autoComplete="email"
            aria-invalid={!!errors.email}
            maxLength={320}
            data-testid="account-email-input"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600" data-testid="account-email-error">
              {errors.email.message}
            </p>
          )}
        </Field>

        <Field>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Enter password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            maxLength={128}
            data-testid="password-input"
            {...register("password")}
          />
          {errors.password && (
            <p className="mt-2 text-sm text-red-600" data-testid="password-error">
              {errors.password.message}
            </p>
          )}
        </Field>

        {serverError && (
          <div className="rounded-md bg-red-50 p-4" data-testid="server-error">
            <p className="text-sm text-red-800">{serverError}</p>
          </div>
        )}

        <Button
          type="submit"
          className="mt-6 cursor-pointer"
          size="lg"
          disabled={createBusinessAccountMutation.isPending}
          data-testid="create-account-submit-button"
        >
          {createBusinessAccountMutation.isPending ? "Creating..." : "Continue"}
        </Button>
      </form>

      <p className="mt-4 text-xs">
        Already have a business account?{" "}
        <NextLink href="/biz/login" className="font-bold text-sky-800" data-testid="login-link">
          Log in
        </NextLink>
      </p>
    </>
  );
}

export { CreateAccountStep };
