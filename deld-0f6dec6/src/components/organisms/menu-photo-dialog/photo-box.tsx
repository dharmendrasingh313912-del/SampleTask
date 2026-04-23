"use client";

import "swiper/css";
import NextImage from "next/image";
import type { MutableRefObject } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { titleCase } from "title-case";
import { CarouselNavigationButtons } from "@/components/molecules/carousel-navigation-buttons/carousel-navigation-buttons";
import type { FoodPhoto, MenuPhoto } from "@/models/restaurants/restaurant";

type MenuOrFoodPhoto = MenuPhoto | FoodPhoto;

type PhotoBoxProps = {
  photos: MenuOrFoodPhoto[];
  initialPhotoIndex: number;
  currentIndex: number;
  headline: string;
  swiperRef: MutableRefObject<SwiperType | null>;
  onSlideChange: (index: number) => void;
};

function PhotoBox(props: PhotoBoxProps) {
  const { photos, initialPhotoIndex, currentIndex, headline, swiperRef, onSlideChange } = props;

  return (
    <div className="relative min-w-0 flex-1 overflow-hidden bg-black">
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        initialSlide={initialPhotoIndex}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => onSlideChange(swiper.activeIndex)}
        className="h-full w-full"
      >
        {photos.map((photo, index) => {
          const photoHeadline = "category" in photo ? photo.category : photo.menu_type;
          const photoAlt = titleCase(photoHeadline.replace(/[_-]/g, " "));
          return (
            <SwiperSlide key={index} className="flex h-full items-center justify-center">
              <NextImage
                src={photo.url}
                alt={photoAlt}
                width={940}
                height={1000}
                sizes="(max-width: 1300px) calc(100vw - 440px), 940px"
                className="h-full w-full object-contain"
                priority={index === initialPhotoIndex}
              />
            </SwiperSlide>
          );
        })}
        <CarouselNavigationButtons size={32} hoffset={16} voffset="auto" />
      </Swiper>

      {/* Bottom overlay */}
      <div className="absolute right-0 bottom-0 left-0 z-10 flex flex-row flex-nowrap gap-2 bg-black/50 p-4 text-white">
        <span className="text-xs leading-[18px] font-bold">
          {currentIndex + 1} of {photos.length}
        </span>
        <p className="text-xs leading-[18px] font-normal">{headline}</p>
      </div>
    </div>
  );
}

export { PhotoBox, type PhotoBoxProps };
