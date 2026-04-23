"use client";

import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogClose } from "@/components/atoms/dialog/dialog-close";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { DialogFooter } from "@/components/atoms/dialog/dialog-footer";
import { DialogHeader } from "@/components/atoms/dialog/dialog-header";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { useSpecialtiesStepForm } from "@/components/organisms/fill-in-details-steps/specialties-step/use-specialties-step-form";
import { createSpecialtyMutationOptions } from "@/mutations/specialties/create-specialty-mutation-options";
import { updateSpecialtyMutationOptions } from "@/mutations/specialties/update-specialty-mutation-options";

type EditSpecialtiesDialogProps = {
  currentDescription?: string;
  trigger: ReactNode;
};

function EditSpecialtiesDialog({ currentDescription, trigger }: EditSpecialtiesDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const isAddMode = !currentDescription;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useSpecialtiesStepForm();

  const createMutation = useMutation({
    ...createSpecialtyMutationOptions(),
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

  const updateMutation = useMutation({
    ...updateSpecialtyMutationOptions(),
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

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      if (currentDescription) {
        setValue("description", currentDescription);
      }
      setServerError(null);
    }
  };

  const onSubmit = handleSubmit((data) => {
    setServerError(null);
    if (isAddMode) {
      createMutation.mutate({ description: data.description });
    } else {
      updateMutation.mutate({ description: data.description });
    }
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="xl:max-w-2xl" data-testid="edit-specialties-dialog">
        <form onSubmit={onSubmit}>
          <DialogHeader>
            <DialogTitle>{isAddMode ? "Add Specialties" : "Edit Specialties"}</DialogTitle>
          </DialogHeader>

          <div className="mt-4">
            <p className="text-sm text-gray-600">
              Add a brief description of your business and make yourself stand out to customers.
            </p>

            <h3 className="mt-6 text-xl font-bold">What makes your business unique?</h3>
            <div className="mt-4">
              <div className={`rounded-lg border p-4 ${errors.description ? "border-red-500" : "border-gray-300"}`}>
                <textarea
                  className="w-full resize-none border-none outline-none"
                  rows={6}
                  placeholder="Describe what makes your business special..."
                  data-testid="specialties-textarea"
                  {...register("description")}
                />
              </div>
              {errors.description ?
                <p className="mt-2 text-sm text-red-600" data-testid="specialties-error">
                  {errors.description.message}
                </p>
              : <p className="mt-2 text-sm text-gray-600">
                  View our{" "}
                  <a href="#" className="font-bold" data-testid="guidelines-link">
                    guidelines
                  </a>
                </p>
              }
            </div>

            {serverError && (
              <div className="mt-4 rounded-sm bg-red-50 p-4" data-testid="error-message">
                <p className="text-sm text-red-800">{serverError}</p>
              </div>
            )}
          </div>

          <DialogFooter className="mt-6">
            <DialogClose asChild>
              <Button variant="secondary" size="lg" type="button" data-testid="cancel-button">
                Cancel
              </Button>
            </DialogClose>
            <Button
              variant="primary"
              size="lg"
              type="submit"
              disabled={isAddMode ? createMutation.isPending : updateMutation.isPending}
              data-testid="save-specialties-button"
            >
              {(
                isAddMode ? createMutation.isPending : updateMutation.isPending
              ) ?
                "Saving..."
              : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { EditSpecialtiesDialog };
