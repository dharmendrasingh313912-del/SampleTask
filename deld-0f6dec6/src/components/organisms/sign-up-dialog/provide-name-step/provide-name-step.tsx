import NextImage from "next/image";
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
import { useProvideNameStepForm } from "./use-provide-name-step-form";

type ProvideNameStepProps = {
  onNext: (data: { firstName: string; lastName: string }) => void;
  onBack: () => void;
};

function ProvideNameStep(props: ProvideNameStepProps) {
  const { onNext } = props;
  const { formState } = useSignUpDialogContext();

  const defaultValues =
    formState.stage === "name-provided" || formState.stage === "complete" ?
      { firstName: formState.data.firstName, lastName: formState.data.lastName }
    : undefined;

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useProvideNameStepForm(defaultValues);

  const onSubmit = handleSubmit((data) => onNext(data));

  return (
    <div className="flex min-h-[480px] flex-col p-10">
      <div className="flex flex-col items-center gap-8">
        <NextImage src={squareLogoImgSrc} alt="Deld" width={60} height={30} />

        <DialogTitle className="font-secondary text-center text-[20px] font-bold">What should we call you?</DialogTitle>
      </div>

      <form className="mt-8 flex flex-col justify-between" onSubmit={onSubmit} data-testid="signup-name-form">
        <FieldGroup>
          <Field data-invalid={!!errors.firstName}>
            <FieldLabel htmlFor="firstName">First Name</FieldLabel>
            <Input
              id="firstName"
              placeholder="First Name"
              autoComplete="given-name"
              autoFocus
              aria-invalid={!!errors.firstName}
              data-testid="signup-firstname-input"
              {...register("firstName")}
            />
            {errors.firstName && <FieldError>{errors.firstName.message}</FieldError>}
          </Field>

          <Field data-invalid={!!errors.lastName}>
            <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
            <Input
              id="lastName"
              placeholder="Last Name"
              autoComplete="family-name"
              aria-invalid={!!errors.lastName}
              data-testid="signup-lastname-input"
              {...register("lastName")}
            />
            {errors.lastName && <FieldError>{errors.lastName.message}</FieldError>}
          </Field>
        </FieldGroup>

        <DialogFooter className="flex-row items-center justify-between pt-10 sm:justify-between">
          <p className="text-base font-semibold">Step 1/2</p>
          <Button type="submit" variant="primary" size="xl" className="px-4" data-testid="signup-name-continue-button">
            Continue
          </Button>
        </DialogFooter>
      </form>
    </div>
  );
}

export { ProvideNameStep };
