"use client";
import "swiper/css";
import NextImage from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { CarouselNavigationButtons } from "@/components/molecules/carousel-navigation-buttons/carousel-navigation-buttons";
import type { Restaurant } from "@/models/restaurants/restaurant";
import { CarouselOverlay } from "./carousel-overlay";

type PhotosCarouselProps = {
  photos: string[];
  restaurant: Restaurant;
};

function PhotosCarousel(props: PhotosCarouselProps) {
  const { photos, restaurant } = props;

  return (
    <div className="relative h-[426px] w-full">
      <Swiper spaceBetween={0} slidesPerView="auto" className="h-full">
        {photos.map((photoUrl: string, index: number) => (
          <SwiperSlide
            key={index}
            className="!w-[640px] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(180deg,#0000_31.42%,#000)] after:content-['']"
          >
            <div className="relative h-[426px] w-[640px]">
              <NextImage
                src={photoUrl}
                alt={`Restaurant photo ${index + 1}`}
                width={640}
                height={426}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
        <CarouselNavigationButtons size={33} hoffset={24} voffset="auto" />
      </Swiper>
      <CarouselOverlay restaurant={restaurant} />
    </div>
  );
}

export { PhotosCarousel, type PhotosCarouselProps };
