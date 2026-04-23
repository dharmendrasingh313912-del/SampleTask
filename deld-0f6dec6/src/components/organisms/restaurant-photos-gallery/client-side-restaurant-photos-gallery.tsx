"use client";

import { Bookmark } from "lucide-react";
import NextImage, { type StaticImageData } from "next/image";
import collectionPhotoPlaceholder from "@/assets/collection-photo-placeholder.webp";
import collectionPhotoPlaceholderAlt from "@/assets/collection-photo-placeholder-alt.webp";
import type { Restaurant } from "@/models/restaurants/restaurant";

type ClientSideRestaurantPhotosGalleryProps = {
  restaurants: Restaurant[];
};

function getRawImageSrc(imgSrc: string | StaticImageData): string {
  if (typeof imgSrc === "string") return imgSrc;
  return imgSrc.src;
}

function ClientSideRestaurantPhotosGallery({ restaurants }: ClientSideRestaurantPhotosGalleryProps) {
  const photos = restaurants.flatMap((restaurant) => restaurant.photos?.general ?? []).slice(0, 5);

  const firstPhoto = photos[0] ?? collectionPhotoPlaceholderAlt;
  const remainingPhotos = [
    photos[1] ?? collectionPhotoPlaceholder,
    photos[2] ?? collectionPhotoPlaceholder,
    photos[3] ?? collectionPhotoPlaceholder,
    photos[4] ?? collectionPhotoPlaceholder
  ];

  return (
    <div className="flex h-[316px] w-full">
      <div className="relative h-full w-[400px] overflow-hidden bg-gray-200">
        <NextImage
          src={firstPhoto}
          alt="Restaurant photo"
          fill
          className="absolute inset-0 object-cover"
          sizes="400w"
          priority
          loading="eager"
        />
      </div>
      <div className="grid h-full flex-1 grid-cols-2 grid-rows-2">
        {remainingPhotos.map((photoSrc: string | StaticImageData, index: number) => (
          <div key={index} className="relative h-full w-full overflow-hidden bg-gray-200">
            <NextImage
              src={photoSrc}
              alt={`Restaurant photo ${index + 2}`}
              fill
              className="h-full w-full object-cover"
              sizes="160w"
              priority
              loading="eager"
            />
            {index === remainingPhotos.length - 1 && (
              <div className="absolute inset-0">
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-[5px]"
                  style={{ backgroundImage: `url(${getRawImageSrc(photoSrc)})` }}
                />
                <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/30 text-white">
                  <Bookmark className="size-[30px]" fill="currentColor" />
                  <span className="text-2xl font-normal">{restaurants.length}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export { ClientSideRestaurantPhotosGallery };
