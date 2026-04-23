"use client";

import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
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
import { updateBasicInfoMutationOptions } from "@/mutations/business-accounts/update-basic-info-mutation-options";
import { useBasicInfoForm } from "./use-basic-info-form";

type EditBasicInfoDialogProps = {
  businessName: string;
  phone: string;
  website?: string;
  menuLink?: string;
  trigger: ReactNode;
};

function EditBasicInfoDialog({ businessName, phone, website, menuLink, trigger }: EditBasicInfoDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useBasicInfoForm({ businessName, phone, website, menuLink });

  const updateBasicInfoMutation = useMutation({
    ...updateBasicInfoMutationOptions(),
    onSuccess: () => {
      setServerError(null);
      setOpen(false);
      router.refresh();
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
    updateBasicInfoMutation.mutate(data);
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-2xl" data-testid="edit-basic-info-dialog">
        <form onSubmit={onSubmit} data-testid="edit-basic-info-form">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Basic Info</DialogTitle>
          </DialogHeader>

          <div className="mt-4">
            <p className="text-sm text-gray-600">
              Deld will review your changes by visiting your website and social media profiles after it has been
              submitted.
            </p>

            <FieldGroup className="mt-6">
              <Field>
                <FieldLabel htmlFor="businessName">Business name</FieldLabel>
                <p className="mt-1 text-xs text-gray-500">
                  Do not include address, store ID, tagline licenses (Inc., LLC, PLC).
                </p>
                <Input
                  id="businessName"
                  type="text"
                  className="mt-2"
                  aria-invalid={!!errors.businessName}
                  data-testid="business-name-input"
                  {...register("businessName")}
                />
                {errors.businessName?.message && (
                  <span className="mt-1 text-sm text-red-600" data-testid="business-name-error">
                    {errors.businessName.message}
                  </span>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                <p className="mt-1 text-xs text-gray-500">Do not use tracked or metered phone numbers.</p>
                <Input
                  id="phone"
                  type="tel"
                  className="mt-2"
                  aria-invalid={!!errors.phone}
                  data-testid="phone-input"
                  {...register("phone")}
                />
                {errors.phone?.message && (
                  <span className="mt-1 text-sm text-red-600" data-testid="phone-error">
                    {errors.phone.message}
                  </span>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="website">
                  Website link <span className="text-gray-400">(Optional)</span>
                </FieldLabel>
                <p className="mt-1 text-xs text-gray-500">Do not use third party websites.</p>
                <Input
                  id="website"
                  type="url"
                  placeholder="https://"
                  className="mt-2"
                  aria-invalid={!!errors.website}
                  data-testid="website-input"
                  {...register("website")}
                />
                {errors.website?.message && (
                  <span className="mt-1 text-sm text-red-600" data-testid="website-error">
                    {errors.website.message}
                  </span>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="menuLink">
                  Menu link <span className="text-gray-400">(Optional)</span>
                </FieldLabel>
                <Input
                  id="menuLink"
                  type="url"
                  placeholder="https://"
                  className="mt-2"
                  aria-invalid={!!errors.menuLink}
                  data-testid="menu-link-input"
                  {...register("menuLink")}
                />
                {errors.menuLink?.message && (
                  <span className="mt-1 text-sm text-red-600" data-testid="menu-link-error">
                    {errors.menuLink.message}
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
              <Button variant="secondary" size="lg" type="button" data-testid="cancel-basic-info-button">
                Cancel
              </Button>
            </DialogClose>
            <Button
              variant="primary"
              size="lg"
              type="submit"
              disabled={updateBasicInfoMutation.isPending}
              data-testid="save-basic-info-button"
            >
              {updateBasicInfoMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { EditBasicInfoDialog };
