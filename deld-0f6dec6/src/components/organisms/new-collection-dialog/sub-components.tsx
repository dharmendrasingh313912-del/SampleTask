import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Button } from "../../atoms/button/button";
import { DialogClose } from "../../atoms/dialog/dialog-close";
import { DialogContent } from "../../atoms/dialog/dialog-content";
import { DialogTitle } from "../../atoms/dialog/dialog-title";
import { Divider } from "../../atoms/divider/divider";
import { Field } from "../../atoms/field/field";
import { FieldLabel } from "../../atoms/field/field-label";
import { Input } from "../../atoms/input/input";

type NewCollectionDialogContentProps = {
  children: ReactNode;
};

function NewCollectionDialogContent({ children }: NewCollectionDialogContentProps) {
  return (
    <DialogContent
      className="flex w-[560px] flex-col gap-0 p-10 sm:max-w-[calc(100%-2rem)]"
      aria-describedby={undefined}
    >
      <DialogTitle className="font-secondary mb-2 text-[28px] leading-[36px] font-bold">New Collection</DialogTitle>
      <Divider className="mb-6" />
      {children}
    </DialogContent>
  );
}

type NewCollectionFormFieldProps = {
  register: UseFormRegisterReturn;
  errors?: { message?: string };
};

function NewCollectionFormField({ register, errors }: NewCollectionFormFieldProps) {
  return (
    <Field>
      <FieldLabel className="font-semibold">Collection Name</FieldLabel>
      <Input
        placeholder="Best Sushi Bars, Favorite Cafes..."
        data-testid="collection-name-input"
        aria-invalid={!!errors}
        {...register}
      />
      {errors?.message && <span className="text-sm text-red-500">{errors.message}</span>}
    </Field>
  );
}

type NewCollectionFormActionsProps = {
  isPending: boolean;
  isSaveDisabled: boolean;
};

function NewCollectionFormActions({ isPending, isSaveDisabled }: NewCollectionFormActionsProps) {
  return (
    <div className="mt-8 flex items-start gap-4">
      <Button size="xl" data-testid="save-collection-button" disabled={isSaveDisabled} loading={isPending}>
        Save
      </Button>
      <DialogClose asChild>
        <Button variant="outline" size="xl" data-testid="close-new-collection-dialog-button">
          Close
        </Button>
      </DialogClose>
    </div>
  );
}

export {
  NewCollectionDialogContent,
  type NewCollectionDialogContentProps,
  NewCollectionFormActions,
  type NewCollectionFormActionsProps,
  NewCollectionFormField,
  type NewCollectionFormFieldProps
};
