"use client";

import assert from "assert";
import NextImage from "next/image";
import { useState } from "react";
import { titleCase } from "title-case";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { MenuPhotoDialog } from "@/components/organisms/menu-photo-dialog/menu-photo-dialog";
import type { FoodPhoto, MenuPhoto } from "@/models/restaurants/restaurant";

type MenuOrFoodPhoto = MenuPhoto | FoodPhoto;

type MenuCarouselSlideProps = {
  priority: boolean;
  allPhotos: MenuOrFoodPhoto[];
  photoIndex: number;
};

function MenuCarouselSlide({ priority, allPhotos, photoIndex }: MenuCarouselSlideProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const photo = allPhotos[photoIndex];
  assert.ok(photo, `Photo at index ${photoIndex} must exist in allPhotos array`);

  const rawHeadline = "category" in photo ? photo.category : photo.menu_type;
  const headline = titleCase(rawHeadline.replace(/[_-]/g, " "));

  return (
    <MenuPhotoDialog open={dialogOpen} onOpenChange={setDialogOpen} photos={allPhotos} initialPhotoIndex={photoIndex}>
      <DialogTrigger asChild>
        <div className="flex cursor-pointer flex-col" data-testid="menu-carousel-slide">
          <div className="mb-4 overflow-hidden rounded-lg">
            <NextImage
              src={photo.url}
              alt={headline}
              width={184}
              height={150}
              sizes="184w"
              priority={priority}
              className="h-[150px] w-[184px] object-cover"
            />
          </div>

          <div className="flex flex-col">
            <h3 className="line-clamp-1 text-base font-bold">{headline}</h3>
          </div>
        </div>
      </DialogTrigger>
    </MenuPhotoDialog>
  );
}

export { MenuCarouselSlide, type MenuCarouselSlideProps };
