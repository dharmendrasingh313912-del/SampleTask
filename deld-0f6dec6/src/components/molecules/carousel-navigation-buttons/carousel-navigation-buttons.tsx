import type { ComponentProps } from "react";
import { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import { CarouselNavigationChevron } from "@/components/atoms/carousel-navigation-chevron/carousel-navigation-chevron";
import { cn } from "@/utils/shadcn/cn";

type CarouselNavigationButtonsProps = {
  size: number;
  hoffset: number;
  voffset: "auto" | number;
} & Omit<ComponentProps<"button">, "onClick" | "disabled">;

function CarouselNavigationButtons({
  size,
  hoffset,
  voffset,
  className,
  style,
  ...rest
}: CarouselNavigationButtonsProps) {
  const swiper = useSwiper();
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    const updateState = () => {
      setIsBeginning(swiper.isBeginning);
      setIsEnd(swiper.isEnd);
    };

    updateState();
    swiper.on("slideChange", updateState);

    return () => {
      swiper.off("slideChange", updateState);
    };
  }, [swiper]);

  const positionClasses = voffset === "auto" ? "top-1/2 -translate-y-1/2" : "";

  const positionStyle = voffset === "auto" ? {} : { top: `${voffset}px` };

  return (
    <>
      <CarouselNavigationChevron
        side="left"
        size={size}
        isDisabled={isBeginning}
        onClick={() => swiper.slidePrev()}
        className={cn("absolute z-50", positionClasses, className)}
        style={{ left: `${hoffset}px`, ...positionStyle, ...style }}
        data-testid="carousel-prev-button"
        {...rest}
      />
      <CarouselNavigationChevron
        side="right"
        size={size}
        isDisabled={isEnd}
        onClick={() => swiper.slideNext()}
        className={cn("absolute z-50", positionClasses, className)}
        style={{ right: `${hoffset}px`, ...positionStyle, ...style }}
        data-testid="carousel-next-button"
        {...rest}
      />
    </>
  );
}

export { CarouselNavigationButtons, type CarouselNavigationButtonsProps };
