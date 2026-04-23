import NextImage from "next/image";
import ProfileIcon from "@/assets/profile.svg";
import { Avatar } from "@/components/atoms/avatar/avatar";
import { AvatarFallback } from "@/components/atoms/avatar/avatar-fallback";
import { Button } from "@/components/atoms/button/button";
import { DialogDescription } from "@/components/atoms/dialog/dialog-description";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";
import { Field } from "@/components/atoms/field/field";
import { FieldError } from "@/components/atoms/field/field-error";
import { FieldGroup } from "@/components/atoms/field/field-group";
import { FieldLabel } from "@/components/atoms/field/field-label";
import { Input } from "@/components/atoms/input/input";
import { Separator } from "@/components/atoms/separator/separator";
import { useLogInForm } from "./use-log-in-form";
import { useLogInMutation } from "./use-log-in-mutation";

type LogInFormProps = {
  onSuccess?: () => void;
  onSwitchToSignUp: () => void;
};

function LogInForm(props: LogInFormProps) {
  const { onSuccess, onSwitchToSignUp } = props;
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }
  } = useLogInForm();
  const { mutate, isPending } = useLogInMutation({ setError });

  const onSubmit = handleSubmit((data) => {
    mutate(data, {
      onSuccess
    });
  });

  return (
    <div className="flex flex-col items-center p-10 pt-14">
      <div className="flex flex-col items-center">
        <Avatar className="mb-4 size-12">
          <AvatarFallback>
            <NextImage src={ProfileIcon} alt="Profile" width={48} height={48} />
          </AvatarFallback>
        </Avatar>

        <DialogTitle className="font-secondary mb-2 text-[24px] font-medium">Sign in to Deld</DialogTitle>

        <DialogDescription className="text-foreground mb-8 text-sm font-normal">
          Connect with great local businesses
        </DialogDescription>

        <DialogDescription className="text-center text-xs font-medium">
          By continuing, you agree to Deld&apos;s{" "}
          <a href="#" className="text-sky-800">
            Terms of Service
          </a>{" "}
          and acknowledge Deld&apos;s{" "}
          <a href="#" className="text-sky-800">
            Privacy Policy
          </a>
          .
        </DialogDescription>
      </div>

      <form className="mt-8 w-full" onSubmit={onSubmit} data-testid="login-form">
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
              data-testid="login-email-input"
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
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              data-testid="login-password-input"
              {...register("password")}
            />
            {errors.password && <FieldError>{errors.password.message}</FieldError>}
          </Field>
        </FieldGroup>

        <Button
          type="submit"
          variant="primary"
          size="xl"
          className="mt-8 w-full px-4 font-semibold"
          loading={isPending}
          data-testid="login-submit-button"
        >
          Log In
        </Button>
      </form>

      <Separator className="my-8 w-full" />

      <p className="text-center text-base font-bold">
        New to Deld?{" "}
        <button
          type="button"
          onClick={onSwitchToSignUp}
          className="cursor-pointer text-sky-700"
          data-testid="go-to-sign-up-button"
        >
          Sign up
        </button>
      </p>
    </div>
  );
}

export { LogInForm };
