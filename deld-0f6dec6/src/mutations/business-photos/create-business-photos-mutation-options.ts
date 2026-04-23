import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Photo } from "@/components/organisms/write-review-form/types";
import type { BusinessPhotos } from "@/models/business-photos/business-photos";

type CreateBusinessPhotosInput = {
  photos: Photo[];
};

type CreateBusinessPhotosResponse = {
  success: true;
  data: {
    businessPhotos: BusinessPhotos;
  };
};

function createBusinessPhotosMutationOptions() {
  return mutationOptions({
    async mutationFn(input: CreateBusinessPhotosInput): Promise<BusinessPhotos> {
      const formData = new FormData();

      input.photos.forEach((photo) => {
        if (photo.type === "file") {
          formData.append("photos", photo.file);
        }
      });

      const response = await axios.post<CreateBusinessPhotosResponse>("/api/business-accounts/photos", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      return response.data.data.businessPhotos;
    }
  });
}

export { type CreateBusinessPhotosInput, createBusinessPhotosMutationOptions };
