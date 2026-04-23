"use client";

import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogClose } from "@/components/atoms/dialog/dialog-close";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { DialogFooter } from "@/components/atoms/dialog/dialog-footer";
import { DialogHeader } from "@/components/atoms/dialog/dialog-header";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { Field } from "@/components/atoms/field/field";
import { FieldGroup } from "@/components/atoms/field/field-group";
import { FieldLabel } from "@/components/atoms/field/field-label";
import { Input } from "@/components/atoms/input/input";
import { changePasswordMutationOptions } from "@/mutations/business-accounts/change-password-mutation-options";
import { useChangePasswordForm } from "./use-change-password-form";

type ChangePasswordDialogProps = {
  trigger: ReactNode;
};

function ChangePasswordDialog({ trigger }: ChangePasswordDialogProps) {
  const [open, setOpen] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useChangePasswordForm();

  const changePasswordMutation = useMutation({
    ...changePasswordMutationOptions(),
    onSuccess: () => {
      setServerError(null);
      setOpen(false);
      reset();
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response?.data?.message) {
        setServerError(error.response.data.message);
      } else {
        setServerError("An error occurred. Please try again.");
      }
    }
  });

  const onSubmit = handleSubmit((data) => {
    setServerError(null);
    changePasswordMutation.mutate(data);
  });

  function handleOpenChange(newOpen: boolean) {
    if (!newOpen) {
      reset();
      setServerError(null);
    }
    setOpen(newOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-md" data-testid="change-password-dialog">
        <form onSubmit={onSubmit} data-testid="change-password-form">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Change Password</DialogTitle>
          </DialogHeader>

          <div className="mt-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="currentPassword">Current Password</FieldLabel>
                <Input
                  id="currentPassword"
                  type="password"
                  className="mt-2"
                  aria-invalid={!!errors.currentPassword}
                  data-testid="current-password-input"
                  {...register("currentPassword")}
                />
                {errors.currentPassword?.message && (
                  <span className="mt-1 text-sm text-red-600" data-testid="current-password-error">
                    {errors.currentPassword.message}
                  </span>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
                <Input
                  id="newPassword"
                  type="password"
                  className="mt-2"
                  aria-invalid={!!errors.newPassword}
                  data-testid="new-password-input"
                  {...register("newPassword")}
                />
                {errors.newPassword?.message && (
                  <span className="mt-1 text-sm text-red-600" data-testid="new-password-error">
                    {errors.newPassword.message}
                  </span>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="confirmPassword">Confirm New Password</FieldLabel>
                <Input
                  id="confirmPassword"
                  type="password"
                  className="mt-2"
                  aria-invalid={!!errors.confirmPassword}
                  data-testid="confirm-password-input"
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword?.message && (
                  <span className="mt-1 text-sm text-red-600" data-testid="confirm-password-error">
                    {errors.confirmPassword.message}
                  </span>
                )}
              </Field>
            </FieldGroup>
          </div>

          {serverError && (
            <div className="mt-4 rounded-md bg-red-50 p-4" data-testid="server-error">
              <p className="text-sm text-red-800">{serverError}</p>
            </div>
          )}

          <DialogFooter className="mt-6">
            <DialogClose asChild>
              <Button variant="secondary" size="lg" type="button" data-testid="cancel-change-password-button">
                Cancel
              </Button>
            </DialogClose>
            <Button
              variant="primary"
              size="lg"
              type="submit"
              disabled={changePasswordMutation.isPending}
              data-testid="save-change-password-button"
            >
              {changePasswordMutation.isPending ? "Changing..." : "Change Password"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { ChangePasswordDialog };
