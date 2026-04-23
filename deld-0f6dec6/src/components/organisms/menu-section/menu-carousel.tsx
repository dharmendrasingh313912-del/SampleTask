"use client";
import "swiper/css";
import type { HTMLAttributes } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { CarouselNavigationButtons } from "@/components/molecules/carousel-navigation-buttons/carousel-navigation-buttons";
import type { RestaurantPhotos } from "@/models/restaurants/restaurant";
import { cn } from "@/utils/shadcn/cn";
import { MenuCarouselSlide } from "./menu-carousel-slide";

type MenuCarouselProps = HTMLAttributes<HTMLDivElement> & {
  photos: RestaurantPhotos;
};

function MenuCarousel({ photos, className, ...props }: MenuCarouselProps) {
  const menuPhotos = photos?.menu ?? [];
  const foodPhotos = photos?.food ?? [];
  const allPhotos = [...menuPhotos, ...foodPhotos];

  const imageHeight = 150;
  const buttonSize = 24;
  const buttonVerticalOffset = imageHeight / 2 - buttonSize / 2;

  return (
    <div className={cn("relative w-full overflow-hidden", className)} {...props}>
      <Swiper spaceBetween={0} slidesPerView="auto" className="w-full">
        {allPhotos.map((_photo, index) => {
          return (
            <SwiperSlide key={index} className="mr-4 h-[210px]! w-[184px]!">
              <MenuCarouselSlide priority={index < 4} allPhotos={allPhotos} photoIndex={index} />
            </SwiperSlide>
          );
        })}
        <CarouselNavigationButtons size={buttonSize} hoffset={12} voffset={buttonVerticalOffset} />
      </Swiper>
    </div>
  );
}

export { MenuCarousel, type MenuCarouselProps };
