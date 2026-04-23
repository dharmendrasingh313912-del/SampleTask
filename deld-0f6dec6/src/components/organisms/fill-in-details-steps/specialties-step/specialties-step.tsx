"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Loader2 } from "lucide-react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { createSpecialtyMutationOptions } from "@/mutations/specialties/create-specialty-mutation-options";
import { updateSpecialtyMutationOptions } from "@/mutations/specialties/update-specialty-mutation-options";
import { getSpecialtyQueryOptions } from "@/queries/specialties/get-specialty-query-options";
import { useSpecialtiesStepForm } from "./use-specialties-step-form";

function SpecialtiesStep() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState<string | null>(null);
  const [hasTyped, setHasTyped] = useState(false);

  const { data: existingSpecialty, isLoading: isFetching } = useQuery(getSpecialtyQueryOptions());

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useSpecialtiesStepForm();

  const { onChange, ...restRegister } = register("description");

  useEffect(() => {
    if (existingSpecialty) {
      setValue("description", existingSpecialty.description);
    }
  }, [existingSpecialty, setValue]);

  const createMutation = useMutation({
    ...createSpecialtyMutationOptions(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["specialty"] });
      queryClient.invalidateQueries({ queryKey: ["businessAccountCompletionStatus"] });
      router.push("/biz/dashboard/fill-in-details/photos");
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
      queryClient.invalidateQueries({ queryKey: ["specialty"] });
      queryClient.invalidateQueries({ queryKey: ["businessAccountCompletionStatus"] });
      router.push("/biz/dashboard/fill-in-details/photos");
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

    if (existingSpecialty) {
      updateMutation.mutate({ description: data.description });
    } else {
      createMutation.mutate({ description: data.description });
    }
  });

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <>
      {(isFetching || isLoading) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 backdrop-blur-sm">
          <Loader2 className="text-primary h-12 w-12 animate-spin" />
        </div>
      )}
      <form onSubmit={onSubmit} data-testid="specialties-step">
        <h2 className="text-4xl font-bold">Specialties</h2>
        <p className="mt-4 text-gray-600">
          Add a brief description of your business and make yourself stand out to customers.
        </p>
        <h3 className="mt-8 text-xl font-bold">What makes your business unique?</h3>
        <div className="mt-4 rounded-lg border border-gray-300 p-6">
          <div className={`rounded-lg border p-4 ${errors.description ? "border-red-500" : "border-gray-300"}`}>
            <textarea
              className="w-full resize-none border-none outline-none"
              rows={4}
              placeholder="Describe what makes your business special..."
              data-testid="specialties-textarea"
              {...restRegister}
              onChange={(e) => {
                setHasTyped(true);
                onChange(e);
              }}
            />
          </div>
          {errors.description ?
            <p className="mt-2 text-sm text-red-600" data-testid="specialties-error">
              {errors.description.message}
            </p>
          : <p className="mt-2 text-sm text-gray-600">
              View our{" "}
              <NextLink href="#" className="font-bold" data-testid="guidelines-link">
                guidelines
              </NextLink>
            </p>
          }
        </div>

        {serverError && (
          <div className="mt-4 rounded-md bg-red-50 p-4" data-testid="server-error">
            <p className="text-sm text-red-800">{serverError}</p>
          </div>
        )}

        <div className="mt-8 flex items-center gap-4">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={!hasTyped || isLoading || isFetching}
            data-testid="save-continue-button"
          >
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
            onClick={() => router.push("/biz/dashboard/fill-in-details/photos")}
            data-testid="skip-button"
          >
            Skip for now
          </Button>
        </div>
      </form>
    </>
  );
}

export { SpecialtiesStep };
