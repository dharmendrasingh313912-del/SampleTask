"use client";

import type { UseFormRegister } from "react-hook-form";
import { Tag } from "@/components/atoms/tag/tag";
import type { WriteReviewFormData } from "../use-write-review-form";
import { CharacterCountIndicator } from "./character-count-indicator";

type AboutExperienceProps = {
  register: UseFormRegister<WriteReviewFormData>;
  charCount: number;
  hasError: boolean;
};

export function AboutExperience({ register, charCount, hasError }: AboutExperienceProps) {
  return (
    <div className="flex flex-col">
      <h2 className="font-secondary mb-2 text-base font-bold">Tell us about your experience</h2>
      <p className="mb-2 text-sm font-medium">A few things to consider in your review</p>
      <div className="mb-3 flex gap-2">
        <Tag>Food</Tag>
        <Tag>Service</Tag>
        <Tag>Ambiance</Tag>
      </div>
      <textarea
        {...register("reviewText")}
        data-testid="review-textarea"
        maxLength={1000}
        className="focus:ring-ring-input mb-2 h-[200px] rounded border border-neutral-200 p-4 pb-8 text-base font-medium transition-shadow duration-300 focus:ring-2 focus:outline-none"
      />
      <CharacterCountIndicator charCount={charCount} hasError={hasError} />
    </div>
  );
}
