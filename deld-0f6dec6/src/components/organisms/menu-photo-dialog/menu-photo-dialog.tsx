"use client";

import assert from "assert";
import type { ReactNode } from "react";
import { useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { titleCase } from "title-case";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { DialogDescription } from "@/components/atoms/dialog/dialog-description";
import type { FoodPhoto, MenuPhoto } from "@/models/restaurants/restaurant";
import { InfoBox } from "./info-box";
import { PhotoBox } from "./photo-box";

type MenuOrFoodPhoto = MenuPhoto | FoodPhoto;

type MenuPhotoDialogProps = {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  photos: MenuOrFoodPhoto[];
  initialPhotoIndex: number;
};

function MenuPhotoDialog(props: MenuPhotoDialogProps) {
  const { children, open, onOpenChange, photos, initialPhotoIndex } = props;
  const [currentIndex, setCurrentIndex] = useState(initialPhotoIndex);
  const swiperRef = useRef<SwiperType | null>(null);

  const currentPhoto = photos[currentIndex];
  assert.ok(currentPhoto, `Photo at index ${currentIndex} must exist in photos array`);

  const rawHeadline = "category" in currentPhoto ? currentPhoto.category : currentPhoto.menu_type;
  const headline = titleCase(rawHeadline.replace(/[_-]/g, " "));

  const changeSlide = (index: number) => {
    swiperRef.current?.slideTo(index);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {children}
      <DialogContent
        className="flex h-[min(1000px,calc(100vh-80px))] w-full flex-row border-0 p-0 sm:max-w-[min(1300px,calc(100vw-80px))]"
        data-testid="menu-photo-dialog"
        showCloseButton={false}
      >
        <DialogDescription className="sr-only">Restaurant menu and food photo gallery dialog</DialogDescription>
        <PhotoBox
          photos={photos}
          initialPhotoIndex={initialPhotoIndex}
          currentIndex={currentIndex}
          headline={headline}
          swiperRef={swiperRef}
          onSlideChange={setCurrentIndex}
        />
        <InfoBox
          photos={photos}
          currentIndex={currentIndex}
          headline={headline}
          changeSlide={changeSlide}
          onClose={() => onOpenChange?.(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

export { MenuPhotoDialog, type MenuPhotoDialogProps };
