"use client";

import "swiper/css";
import { ArrowLeft } from "lucide-react";
import NextImage from "next/image";
import { useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { CarouselNavigationButtons } from "@/components/molecules/carousel-navigation-buttons/carousel-navigation-buttons";
import type { Photo } from "@/models/restaurants/restaurant";

type PhotoBoxProps = {
  photos: Photo[];
  category: string;
  initialPhotoIndex: number;
  onBack?: () => void;
};

function PhotoBox({ photos, category, initialPhotoIndex, onBack }: PhotoBoxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialPhotoIndex);

  const handleSlideChange = (swiper: SwiperType) => {
    setCurrentIndex(swiper.activeIndex);
  };

  return (
    <div className="relative min-w-0 flex-1 overflow-hidden bg-black">
      {/* Back button */}
      <button
        onClick={onBack}
        className="duration-complex font-secondary absolute top-6 left-8 z-10 flex cursor-pointer flex-row items-center gap-2 rounded-[12px] bg-white/12 px-4 py-2.5 text-white transition-colors hover:bg-white/32"
        data-testid="photo-preview-back-button"
      >
        <ArrowLeft className="h-6 w-6" />
        <span className="text-sm leading-6 font-semibold">Back to photos</span>
      </button>

      {/* Photo carousel */}
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        initialSlide={initialPhotoIndex}
        onSlideChange={handleSlideChange}
        className="h-full w-full"
      >
        {photos.map((photo, index) => {
          const photoUrl = typeof photo === "string" ? photo : photo.url;
          const altText = `${category} photo ${index + 1}`;

          return (
            <SwiperSlide key={index} className="flex h-full items-center justify-center">
              <NextImage
                src={photoUrl}
                alt={altText}
                width={940}
                height={1000}
                sizes="(max-width: 1300px) calc(100vw - 440px), 940px"
                className="h-full w-full object-contain"
                priority={index === initialPhotoIndex}
              />
            </SwiperSlide>
          );
        })}
        <CarouselNavigationButtons size={40} hoffset={24} voffset="auto" />
      </Swiper>

      {/* Photo counter */}
      <div className="absolute bottom-6 left-8 text-sm font-semibold text-white">
        {currentIndex + 1} / {photos.length}
      </div>
    </div>
  );
}

export { PhotoBox, type PhotoBoxProps };
