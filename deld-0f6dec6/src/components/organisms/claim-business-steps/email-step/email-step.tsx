"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/atoms/button/button";
import { Field } from "@/components/atoms/field/field";
import { Input } from "@/components/atoms/input/input";
import { Label } from "@/components/atoms/label/label";
import { BackButton } from "@/components/molecules/back-button/back-button";
import { ClaimBusinessStep, useClaimBusiness } from "@/contexts/claim-business-context";
import { useEmailStepForm } from "./use-email-step-form";

function EmailStep() {
  const context = useClaimBusiness();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useEmailStepForm(context.step === ClaimBusinessStep.Email ? context.formData.email : undefined);

  if (context.step !== ClaimBusinessStep.Email) {
    router.push("/");
    return;
  }

  function onSubmit(data: { email: string }) {
    if (context.step === ClaimBusinessStep.Email) {
      context.goToNextStep(data.email);
    }
  }

  return (
    <>
      <BackButton onClick={context.goBack} data-testid="email-step-back-button" />

      <h2 className="mb-2 text-4xl font-bold">Now, let&#39;s add your business email</h2>
      <p className="text-md mb-8 text-gray-600">We&#39;ll use this to contact you about your business.</p>

      <form onSubmit={handleSubmit(onSubmit)} data-testid="email-step-form">
        <Field>
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            maxLength={320}
            data-testid="business-email-input"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600" data-testid="business-email-error">
              {errors.email.message}
            </p>
          )}
        </Field>

        <Button
          type="submit"
          className="mt-6 cursor-pointer"
          size="lg"
          disabled={!isValid}
          data-testid="email-step-continue-button"
        >
          Continue
        </Button>
      </form>
    </>
  );
}

export { EmailStep };
