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
import { DayHoursField } from "@/components/organisms/fill-in-details-steps/business-hours-step/day-hours-field";
import { useBusinessHoursStepForm } from "@/components/organisms/fill-in-details-steps/business-hours-step/use-business-hours-step-form";
import type { BusinessHoursData } from "@/models/business-hours/business-hours";
import { createBusinessHoursMutationOptions } from "@/mutations/business-hours/create-business-hours-mutation-options";
import { updateBusinessHoursMutationOptions } from "@/mutations/business-hours/update-business-hours-mutation-options";

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

type EditBusinessHoursDialogProps = {
  currentHours?: BusinessHoursData;
  trigger: ReactNode;
};

function EditBusinessHoursDialog({ currentHours, trigger }: EditBusinessHoursDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const isAddMode = !currentHours;

  const {
    handleSubmit,
    watch,
    setValue,
    control,
    reset,
    formState: { errors }
  } = useBusinessHoursStepForm();

  const createMutation = useMutation({
    ...createBusinessHoursMutationOptions(),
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
    ...updateBusinessHoursMutationOptions(),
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
      if (currentHours) {
        reset(currentHours);
      }
      setServerError(null);
    }
  };

  const handleToggleOpen = (day: (typeof DAYS_OF_WEEK)[number]) => {
    const currentValue = watch(day);
    setValue(
      day,
      {
        ...currentValue,
        isOpen: !currentValue.isOpen,
        is24Hours: false,
        timeRanges: !currentValue.isOpen ? currentValue.timeRanges : [{ openTime: "", closeTime: "" }]
      },
      { shouldValidate: false, shouldDirty: true }
    );
  };

  const handleToggle24Hours = (day: (typeof DAYS_OF_WEEK)[number]) => {
    const currentValue = watch(day);
    setValue(
      day,
      {
        ...currentValue,
        is24Hours: !currentValue.is24Hours,
        isOpen: true,
        timeRanges: !currentValue.is24Hours ? [{ openTime: "", closeTime: "" }] : currentValue.timeRanges
      },
      { shouldValidate: false, shouldDirty: true }
    );
  };

  const onSubmit = handleSubmit((data) => {
    setServerError(null);
    if (isAddMode) {
      createMutation.mutate({ hours: data });
    } else {
      updateMutation.mutate({ hours: data });
    }
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto xl:max-w-4xl" data-testid="edit-business-hours-dialog">
        <form onSubmit={onSubmit}>
          <DialogHeader>
            <DialogTitle>{isAddMode ? "Add Business Hours" : "Edit Business Hours"}</DialogTitle>
          </DialogHeader>

          <div className="mt-4">
            <p className="text-sm text-gray-600">Update your business hours so customers know when you&apos;re open.</p>

            <div className="mt-6 rounded-lg border border-gray-300 p-6">
              {DAYS_OF_WEEK.map((day) => (
                <DayHoursField
                  key={day}
                  day={day}
                  control={control}
                  onToggleOpen={() => handleToggleOpen(day)}
                  onToggle24Hours={() => handleToggle24Hours(day)}
                  errors={errors}
                />
              ))}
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
              data-testid="save-hours-button"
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

export { EditBusinessHoursDialog };
