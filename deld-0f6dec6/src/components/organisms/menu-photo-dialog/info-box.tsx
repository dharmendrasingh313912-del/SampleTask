"use client";

import { X } from "lucide-react";
import NextImage from "next/image";
import { titleCase } from "title-case";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";
import type { FoodPhoto, MenuPhoto } from "@/models/restaurants/restaurant";
import { cn } from "@/utils/shadcn/cn";

type MenuOrFoodPhoto = MenuPhoto | FoodPhoto;

type InfoBoxProps = {
  photos: MenuOrFoodPhoto[];
  currentIndex: number;
  headline: string;
  changeSlide: (index: number) => void;
  onClose: () => void;
};

function InfoBox(props: InfoBoxProps) {
  const { photos, currentIndex, headline, changeSlide, onClose } = props;

  return (
    <div className="flex w-[360px] flex-col">
      {/* Title line */}
      <div className="flex flex-row items-center justify-between gap-6 p-6">
        <DialogTitle className="font-secondary text-xl leading-7 font-bold">{headline}</DialogTitle>
        <button
          onClick={onClose}
          className="group relative inline-flex size-6 shrink-0 cursor-pointer items-center justify-center"
          aria-label="Close dialog"
          data-testid="close-button"
        >
          <div className="duration-shorter pointer-events-none absolute top-1/2 left-1/2 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-500/0 transition-colors group-hover:bg-gray-500/10" />
          <X className="relative size-6" />
        </button>
      </div>

      {/* Photos grid */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="grid grid-cols-2 gap-2">
          {photos.map((photo, index) => {
            const photoHeadline = "category" in photo ? photo.category : photo.menu_type;
            const photoAlt = titleCase(photoHeadline.replace(/[_-]/g, " "));
            return (
              <button
                key={index}
                onClick={() => changeSlide(index)}
                className={cn(
                  "relative h-[85px] cursor-pointer overflow-hidden rounded after:pointer-events-none after:absolute after:inset-0 after:content-['']",
                  currentIndex !== index ? "after:bg-white/50" : "after:border-2 after:border-[#333333]"
                )}
                aria-label={`View ${photoAlt}`}
                data-testid={`photo-grid-item-${index}`}
              >
                <NextImage
                  src={photo.url}
                  alt={photoAlt}
                  width={162}
                  height={85}
                  sizes="162px"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export { InfoBox, type InfoBoxProps };
