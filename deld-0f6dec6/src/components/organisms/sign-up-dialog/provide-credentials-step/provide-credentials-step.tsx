import NextImage from "next/image";
import type { MouseEvent } from "react";
import squareLogoImgSrc from "@/assets/square-logo.png";
import { Button } from "@/components/atoms/button/button";
import { DialogFooter } from "@/components/atoms/dialog/dialog-footer";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";
import { Field } from "@/components/atoms/field/field";
import { FieldError } from "@/components/atoms/field/field-error";
import { FieldGroup } from "@/components/atoms/field/field-group";
import { FieldLabel } from "@/components/atoms/field/field-label";
import { Input } from "@/components/atoms/input/input";
import { useSignUpDialogContext } from "../sign-up-dialog-context";
import { useProvideCredentialsStepForm } from "./use-provide-credentials-step-form";

type ProvideCredentialsStepProps = {
  onNext: (data: { email: string; password: string }) => void;
  onBack: () => void;
  submitting?: boolean;
};

function ProvideCredentialsStep(props: ProvideCredentialsStepProps) {
  const { onNext, onBack, submitting = false } = props;
  const { formState } = useSignUpDialogContext();

  const defaultValues =
    formState.stage === "complete" ? { email: formState.data.email, password: formState.data.password } : undefined;

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useProvideCredentialsStepForm(defaultValues);

  const onSubmit = handleSubmit((data) => onNext(data));

  const handleBack = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onBack();
  };

  return (
    <div className="flex min-h-[480px] flex-col p-10">
      <div className="flex flex-col items-center gap-8">
        <NextImage src={squareLogoImgSrc} alt="Deld" width={60} height={30} />

        <DialogTitle className="font-secondary text-center text-[20px] font-bold">Lets get to know you</DialogTitle>
      </div>

      <form className="mt-8 flex flex-col justify-between" onSubmit={onSubmit} data-testid="signup-credentials-form">
        <FieldGroup>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="Email"
              autoComplete="email"
              autoFocus
              aria-invalid={!!errors.email}
              data-testid="signup-email-input"
              {...register("email")}
            />
            {errors.email && <FieldError>{errors.email.message}</FieldError>}
          </Field>

          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              type="password"
              placeholder="Password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              data-testid="signup-password-input"
              {...register("password")}
            />
            {errors.password && <FieldError>{errors.password.message}</FieldError>}
          </Field>
        </FieldGroup>

        <DialogFooter className="flex-row items-center justify-between pt-10 sm:justify-between">
          <p className="text-base font-semibold">Step 2/2</p>
          <div className="flex flex-row gap-4">
            <Button
              type="button"
              variant="outline"
              size="xl"
              className="px-4"
              onClick={handleBack}
              disabled={submitting}
              data-testid="signup-credentials-back-button"
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="xl"
              className="px-4"
              loading={submitting}
              data-testid="signup-credentials-continue-button"
            >
              Continue
            </Button>
          </div>
        </DialogFooter>
      </form>
    </div>
  );
}

export { ProvideCredentialsStep };
