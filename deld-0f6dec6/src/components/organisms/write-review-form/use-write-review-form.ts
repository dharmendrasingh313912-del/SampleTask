import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { Review } from "@/models/reviews/review";
import type { Photo } from "./types";

const photoSchema = z.union([
  z.object({ type: z.literal("file"), file: z.instanceof(File) }),
  z.object({ type: z.literal("url"), url: z.string() })
]);

const writeReviewFormSchema = z.object({
  rating: z.number().min(1, "Please select a rating"),
  reviewText: z
    .string()
    .min(1, "Please write a review")
    .refine((val) => val.trim().length >= 85, {
      message: "Review must be at least 85 characters"
    }),
  photos: z.array(photoSchema)
});

type WriteReviewFormData = z.infer<typeof writeReviewFormSchema>;

const defaultFormValues: WriteReviewFormData = {
  rating: 0,
  reviewText: "",
  photos: []
};

function createDefaultValuesFromReview(review: Review): WriteReviewFormData {
  const initialPhotos: Photo[] = review.photos.map((url) => ({ type: "url" as const, url }));

  return {
    rating: review.rating,
    reviewText: review.text,
    photos: initialPhotos
  };
}

type UseWriteReviewFormOptions = {
  review?: Review | null;
  initialRating?: number;
};

function useWriteReviewForm(options?: UseWriteReviewFormOptions) {
  const { review, initialRating } = options || {};
  let defaultValues = review ? createDefaultValuesFromReview(review) : defaultFormValues;

  if (initialRating !== undefined && !review) {
    defaultValues = {
      ...defaultValues,
      rating: initialRating
    };
  }

  return useForm<WriteReviewFormData>({
    resolver: zodResolver(writeReviewFormSchema),
    defaultValues,
    mode: "onSubmit"
  });
}

export { useWriteReviewForm, type WriteReviewFormData };
