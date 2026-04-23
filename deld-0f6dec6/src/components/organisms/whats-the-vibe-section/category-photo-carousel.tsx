"use client";
import "swiper/css";
import NextImage from "next/image";
import type { HTMLAttributes } from "react";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { CarouselNavigationButtons } from "@/components/molecules/carousel-navigation-buttons/carousel-navigation-buttons";
import { VibePhotoDialog } from "@/components/organisms/vibe-photo-dialog/vibe-photo-dialog";
import type { Photo } from "@/models/restaurants/restaurant";
import { cn } from "@/utils/shadcn/cn";

type CategoryPhotoCarouselProps = HTMLAttributes<HTMLDivElement> & {
  photos: Photo[];
  category: string;
};

function CategoryPhotoCarousel({ photos, category, className, ...props }: CategoryPhotoCarouselProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const imageWidth = 200;
  const imageHeight = 150;
  const buttonSize = 24;
  const buttonVerticalOffset = imageHeight / 2 - buttonSize / 2;

  const handlePhotoClick = () => {
    setDialogOpen(true);
  };

  return (
    <>
      <div className={cn("relative h-[150px] w-[200px] overflow-hidden", className)} {...props}>
        <Swiper spaceBetween={0} slidesPerView={1} className="h-full w-full">
          {photos.map((photo, index) => {
            const photoUrl = typeof photo === "string" ? photo : photo.url;
            const altText = `${category} photo ${index + 1}`;

            return (
              <SwiperSlide key={index} className="h-[150px]! w-[200px]!">
                <button
                  onClick={handlePhotoClick}
                  className="h-full w-full cursor-pointer"
                  data-testid={`vibe-carousel-slide-${category}-${index}`}
                >
                  <NextImage
                    src={photoUrl}
                    alt={altText}
                    width={imageWidth}
                    height={imageHeight}
                    sizes="200w"
                    priority={index === 0}
                    className="h-[150px] w-[200px] rounded-lg object-cover"
                  />
                </button>
              </SwiperSlide>
            );
          })}
          <CarouselNavigationButtons size={buttonSize} hoffset={12} voffset={buttonVerticalOffset} />
        </Swiper>
      </div>

      <VibePhotoDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}

export { CategoryPhotoCarousel, type CategoryPhotoCarouselProps };
