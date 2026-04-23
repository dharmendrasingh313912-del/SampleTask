import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Photo } from "@/components/organisms/write-review-form/types";

type EditReviewInput = {
  reviewId: string;
  rating: number;
  reviewText: string;
  photos: Photo[];
};

type EditReviewResponse = {
  success: true;
};

function editReviewMutationOptions() {
  return mutationOptions({
    async mutationFn(input: EditReviewInput): Promise<void> {
      const formData = new FormData();

      formData.append("reviewId", input.reviewId);
      formData.append("rating", String(input.rating));
      formData.append("reviewText", input.reviewText);

      input.photos.forEach((photo) => {
        if (photo.type === "file") {
          formData.append("newPhotos", photo.file);
        } else if (photo.type === "url") {
          formData.append("existingPhotos", photo.url);
        }
      });

      await axios.patch<EditReviewResponse>("/api/reviews", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
    }
  });
}

export { type EditReviewInput, editReviewMutationOptions };
