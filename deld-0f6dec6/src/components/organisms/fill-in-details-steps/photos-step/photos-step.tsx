"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ChangeEvent, useRef, useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { createBusinessPhotosMutationOptions } from "@/mutations/business-photos/create-business-photos-mutation-options";
import { updateBusinessPhotosMutationOptions } from "@/mutations/business-photos/update-business-photos-mutation-options";
import { getCompletionStatusQueryOptions } from "@/queries/business-accounts/get-completion-status-query-options";
import { getBusinessPhotosQueryOptions } from "@/queries/business-photos/get-business-photos-query-options";
import { EmptyDropzone } from "../../write-review-form/attach-photos/empty-dropzone";
import { PhotosGrid } from "../../write-review-form/attach-photos/photos-grid";
import type { Photo } from "../../write-review-form/types";
import { MAX_PHOTOS } from "./constants";

function deduplicateFiles(existingPhotos: Photo[], newFiles: File[]): File[] {
  return newFiles.filter((newFile) => {
    return !existingPhotos.some(
      (photo) =>
        photo.type === "file" &&
        photo.file.name === newFile.name &&
        photo.file.size === newFile.size &&
        photo.file.lastModified === newFile.lastModified
    );
  });
}

function PhotosStep() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [userPhotos, setUserPhotos] = useState<Photo[]>([]);
  const [hasUserInteraction, setHasUserInteraction] = useState(false);

  const { data: existingBusinessPhotos, isLoading: isFetching } = useQuery(getBusinessPhotosQueryOptions());

  const serverPhotos: Photo[] =
    existingBusinessPhotos && existingBusinessPhotos.photos.length > 0 ?
      existingBusinessPhotos.photos.map(
        (url): Photo => ({
          type: "url",
          url
        })
      )
    : [];

  const photos = hasUserInteraction ? userPhotos : serverPhotos;

  const createMutation = useMutation({
    ...createBusinessPhotosMutationOptions(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["businessPhotos"] });
      await queryClient.invalidateQueries({ queryKey: ["businessAccountCompletionStatus"] });

      const updatedStatus = await queryClient.fetchQuery(getCompletionStatusQueryOptions());
      const allCompleted = updatedStatus.businessHours && updatedStatus.specialties && updatedStatus.photos;

      if (allCompleted) {
        router.push("/biz/dashboard");
      } else {
        router.push("/biz/dashboard/fill-in-details/almost-done");
      }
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
    ...updateBusinessPhotosMutationOptions(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["businessPhotos"] });
      await queryClient.invalidateQueries({ queryKey: ["businessAccountCompletionStatus"] });

      const updatedStatus = await queryClient.fetchQuery(getCompletionStatusQueryOptions());
      const allCompleted = updatedStatus.businessHours && updatedStatus.specialties && updatedStatus.photos;

      if (allCompleted) {
        router.push("/biz/dashboard");
      } else {
        router.push("/biz/dashboard/fill-in-details/almost-done");
      }
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response?.data?.message) {
        setServerError(error.response.data.message);
      } else {
        setServerError("An error occurred. Please try again.");
      }
    }
  });

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const currentPhotos = hasUserInteraction ? userPhotos : serverPhotos;
    const newFiles = Array.from(files);
    const availableSlots = MAX_PHOTOS - currentPhotos.length;
    const deduplicatedFiles = deduplicateFiles(currentPhotos, newFiles);
    const filesToAdd = deduplicatedFiles.slice(0, availableSlots);

    const newPhotos: Photo[] = filesToAdd.map((file) => ({ type: "file", file }));
    setUserPhotos([...currentPhotos, ...newPhotos]);
    setHasUserInteraction(true);
  };

  const handlePhotoRemove = (index: number) => {
    const currentPhotos = hasUserInteraction ? userPhotos : serverPhotos;
    const updatedPhotos = currentPhotos.filter((_, i) => i !== index);
    setUserPhotos(updatedPhotos);
    setHasUserInteraction(true);
  };

  const handleSubmit = async () => {
    setServerError(null);

    if (existingBusinessPhotos && !hasUserInteraction) {
      const completionStatus = await queryClient.fetchQuery(getCompletionStatusQueryOptions());
      const allCompleted = completionStatus.businessHours && completionStatus.specialties && completionStatus.photos;

      if (allCompleted) {
        router.push("/biz/dashboard");
      } else {
        router.push("/biz/dashboard/fill-in-details/almost-done");
      }
      return;
    }

    // Send all photos (both existing URLs and new files)
    if (existingBusinessPhotos) {
      updateMutation.mutate({ photos });
    } else {
      // For create, only send new files
      const photoFiles: Photo[] = photos.filter((photo) => photo.type === "file");
      createMutation.mutate({ photos: photoFiles });
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;
  const hasPhotos = photos.length > 0;

  return (
    <>
      {(isFetching || isLoading) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 backdrop-blur-sm">
          <Loader2 className="text-primary h-12 w-12 animate-spin" />
        </div>
      )}
      <div data-testid="photos-step" className={hasPhotos ? "flex h-full flex-col" : ""}>
        <h1 className="text-3xl font-bold">Photos</h1>
        <p className="mt-4 text-gray-600">
          Photos are essential to presenting your business on Deld. To help customers learn about and choose your
          business, upload multiple photos to look your best.
        </p>
        <div className={`mt-6 rounded-lg border border-gray-300 p-6 ${hasPhotos ? "flex-1" : ""}`}>
          {hasPhotos ?
            <PhotosGrid
              photos={photos}
              onFileChange={handleFileChange}
              fileInputRef={fileInputRef}
              onPhotoRemove={handlePhotoRemove}
              maxPhotos={MAX_PHOTOS}
            />
          : <EmptyDropzone onFileChange={handleFileChange} fileInputRef={fileInputRef} />}
        </div>

        {serverError && (
          <div className="mt-4 rounded-md bg-red-50 p-4" data-testid="server-error">
            <p className="text-sm text-red-800">{serverError}</p>
          </div>
        )}

        <div className="mt-8 flex items-center gap-4">
          <Button
            type="button"
            variant="primary"
            size="lg"
            disabled={!hasPhotos || isLoading || isFetching}
            onClick={handleSubmit}
          >
            {isLoading ?
              "Saving..."
            : isFetching ?
              "Loading..."
            : "Save & Continue →"}
          </Button>
          <Button type="button" variant="secondary" size="lg" onClick={() => router.push("/biz/dashboard")}>
            Skip for now
          </Button>
        </div>
      </div>
    </>
  );
}

export { PhotosStep };
