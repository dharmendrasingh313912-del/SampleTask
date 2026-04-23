"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { createBusinessHoursMutationOptions } from "@/mutations/business-hours/create-business-hours-mutation-options";
import { updateBusinessHoursMutationOptions } from "@/mutations/business-hours/update-business-hours-mutation-options";
import { getBusinessHoursQueryOptions } from "@/queries/business-hours/get-business-hours-query-options";
import { DayHoursField } from "./day-hours-field";
import { useBusinessHoursStepForm } from "./use-business-hours-step-form";

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

function BusinessHoursStep() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState<string | null>(null);

  const { data: existingBusinessHours, isLoading: isFetching } = useQuery(getBusinessHoursQueryOptions());

  const {
    handleSubmit,
    watch,
    setValue,
    control,
    reset,
    formState: { errors }
  } = useBusinessHoursStepForm();

  useEffect(() => {
    if (existingBusinessHours) {
      reset(existingBusinessHours.hours);
    }
  }, [existingBusinessHours, reset]);

  const createMutation = useMutation({
    ...createBusinessHoursMutationOptions(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["businessHours"] });
      queryClient.invalidateQueries({ queryKey: ["businessAccountCompletionStatus"] });
      router.push("/biz/dashboard/fill-in-details/specialties");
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
      queryClient.invalidateQueries({ queryKey: ["businessHours"] });
      queryClient.invalidateQueries({ queryKey: ["businessAccountCompletionStatus"] });
      router.push("/biz/dashboard/fill-in-details/specialties");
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

    if (existingBusinessHours) {
      updateMutation.mutate({ hours: data });
    } else {
      createMutation.mutate({ hours: data });
    }
  });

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

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <>
      {(isFetching || isLoading) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 backdrop-blur-sm">
          <Loader2 className="text-primary h-12 w-12 animate-spin" />
        </div>
      )}
      <form onSubmit={onSubmit} data-testid="business-hours-step">
        <h2 className="text-4xl font-bold">Business hours</h2>
        <p className="mt-4 text-gray-600">
          Add your business hours so customers know when you&apos;re open. You can add upcoming holiday hours or any
          special hours on Business Information.
        </p>
        <h3 className="mt-8 text-xl font-bold">When are you open?</h3>

        <div className="mt-4 rounded-lg border border-gray-300 p-6">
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
          <div className="mt-4 rounded-md bg-red-50 p-4" data-testid="server-error">
            <p className="text-sm text-red-800">{serverError}</p>
          </div>
        )}

        <div className="mt-8 mb-4 flex items-center gap-4">
          <Button type="submit" variant="primary" size="lg" disabled={isLoading || isFetching}>
            {isLoading ?
              "Saving..."
            : isFetching ?
              "Loading..."
            : "Save & Continue →"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => router.push("/biz/dashboard/fill-in-details/specialties")}
          >
            Skip for now
          </Button>
        </div>
      </form>
    </>
  );
}

export { BusinessHoursStep };
