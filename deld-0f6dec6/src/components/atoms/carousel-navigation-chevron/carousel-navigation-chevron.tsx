import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type CarouselNavigationChevronProps = ComponentProps<"button"> & {
  side: "left" | "right";
  size?: number;
  isDisabled?: boolean;
};

function CarouselNavigationChevron(props: CarouselNavigationChevronProps) {
  const { side, size = 32, isDisabled = false, className, style, ...rest } = props;
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  const iconSize = Math.round(size * 0.6);
  // Scale offset proportionally: 2px for 32px button (ratio: 2/32 = 0.0625)
  const marginOffset = Math.round(size * 0.0625 * 2) / 2; // Round to nearest 0.5

  return (
    <button
      className={cn(
        "flex items-center justify-center rounded-full bg-white transition-opacity",
        isDisabled ? "cursor-default opacity-30" : "cursor-pointer opacity-80",
        className
      )}
      style={{ width: size, height: size, ...style }}
      aria-label={side === "left" ? "Previous slide" : "Next slide"}
      disabled={isDisabled}
      {...rest}
    >
      <Icon
        className="text-black"
        size={iconSize}
        style={side === "left" ? { marginLeft: -marginOffset } : { marginRight: -marginOffset }}
      />
    </button>
  );
}

export { CarouselNavigationChevron, type CarouselNavigationChevronProps };
