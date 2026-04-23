import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Photo } from "@/components/organisms/write-review-form/types";

type UpdateBusinessPhotosInput = {
  photos: Photo[];
};

type UpdateBusinessPhotosResponse = {
  success: true;
};

function updateBusinessPhotosMutationOptions() {
  return mutationOptions({
    async mutationFn(input: UpdateBusinessPhotosInput): Promise<void> {
      const formData = new FormData();

      /**
       * Why we convert all photos to File objects:
       *
       * The backend expects only File objects in the FormData, not URLs.
       * When updating photos, we need to send:
       * 1. New photos (already File objects from file input)
       * 2. Existing photos that user wants to keep (URLs that need to be converted)
       *
       * The backend will:
       * - Delete all existing files from disk
       * - Detect which Files are "old" (by checking if filename exists on disk before deletion)
       * - Save old files with original names (preserving order)
       * - Save new files with generated names
       *
       * This approach ensures:
       * - Photos user removed are deleted from disk
       * - Photos user kept maintain their original order
       * - New photos are added with proper naming
       */
      for (const photo of input.photos) {
        if (photo.type === "file") {
          // New photo uploaded by user - already a File object
          formData.append("photos", photo.file);
        } else {
          // Existing photo (URL) - fetch and convert to File to preserve it
          const response = await fetch(photo.url);
          if (!response.ok) {
            throw new Error(`Failed to fetch photo ${photo.url}: HTTP ${response.status} ${response.statusText}`);
          }

          const blob = await response.blob();

          // Extract filename from URL (e.g., "/images/.../photo_1_1234567890.jpg" -> "photo_1_1234567890.jpg")
          const urlParts = photo.url.split("/");
          const fileName = urlParts[urlParts.length - 1];

          if (!fileName) {
            throw new Error(`Could not extract filename from URL: ${photo.url}`);
          }

          // Create File with original filename so backend can identify it as existing
          const file = new File([blob], fileName, { type: blob.type || "image/jpeg" });
          formData.append("photos", file);
        }
      }

      await axios.put<UpdateBusinessPhotosResponse>("/api/business-accounts/photos", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
    }
  });
}

export { type UpdateBusinessPhotosInput, updateBusinessPhotosMutationOptions };
