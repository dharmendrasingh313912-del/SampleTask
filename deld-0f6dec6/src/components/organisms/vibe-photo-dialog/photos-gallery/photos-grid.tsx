"use client";

import NextImage from "next/image";
import type { Photo } from "@/models/restaurants/restaurant";

type PhotosGridProps = {
  photos: Photo[];
  category: string;
  onPhotoClick?: (photoIndex: number) => void;
};

function PhotosGrid({ photos, category, onPhotoClick }: PhotosGridProps) {
  return (
    <div className="px-8 pt-6 pb-3">
      {/* Grid with responsive columns based on breakpoints */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {photos.map((photo, index) => {
          const photoUrl = typeof photo === "string" ? photo : photo.url;
          const altText = `${category} photo ${index + 1}`;

          return (
            <button
              key={index}
              onClick={() => onPhotoClick?.(index)}
              className="relative aspect-square w-full cursor-pointer overflow-hidden rounded-lg transition-opacity hover:opacity-90"
              data-testid={`photo-grid-item-${category}-${index}`}
            >
              <NextImage
                src={photoUrl}
                alt={altText}
                fill
                sizes="(min-width: 1536px) 20vw, (min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { PhotosGrid };
