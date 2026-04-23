import { mutationOptions } from "@tanstack/react-query";
import axios from "axios";
import type { Photo } from "@/components/organisms/write-review-form/types";

type CreateReviewInput = {
  restaurantId: string;
  userId: string;
  username: string;
  rating: number;
  reviewText: string;
  photos: Photo[];
};

type CreateReviewResponse = {
  success: true;
  data: {
    reviewId: string;
  };
};

function createReviewMutationOptions() {
  return mutationOptions({
    async mutationFn(input: CreateReviewInput): Promise<string> {
      const formData = new FormData();

      formData.append("restaurantId", input.restaurantId);
      formData.append("userId", input.userId);
      formData.append("username", input.username);
      formData.append("rating", String(input.rating));
      formData.append("reviewText", input.reviewText);

      input.photos.forEach((photo) => {
        if (photo.type === "file") {
          formData.append("photos", photo.file);
        }
      });

      const response = await axios.post<CreateReviewResponse>("/api/reviews", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      return response.data.data.reviewId;
    }
  });
}

export { type CreateReviewInput, createReviewMutationOptions };
