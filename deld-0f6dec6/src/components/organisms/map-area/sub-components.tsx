import type { ComponentProps, CSSProperties } from "react";
import { HEADER_HEIGHT } from "@/config/ui/header";
import { cn } from "@/utils/shadcn/cn";

type MapAreaRootProps = ComponentProps<"div">;

function MapAreaRoot(props: MapAreaRootProps) {
  const { className, style, ...rest } = props;

  return (
    <div
      {...rest}
      style={{ "--header-height": `${HEADER_HEIGHT}px`, ...style } as CSSProperties}
      className={cn("relative flex-1 bg-gray-100", className)}
    />
  );
}

export { MapAreaRoot, type MapAreaRootProps };

type MapAreaStickyPanelProps = ComponentProps<"div">;

function MapAreaStickyPanel(props: MapAreaStickyPanelProps) {
  const { className, ...rest } = props;

  return (
    <div
      {...rest}
      className={cn(
        "sticky top-(--header-height) left-0 h-[calc(100vh-var(--header-height))] w-full",
        "before:pointer-events-none before:absolute before:top-0 before:left-0 before:z-250 before:h-full before:w-[18px] before:bg-linear-to-r before:from-black/5 before:to-transparent",
        className
      )}
    />
  );
}

export { MapAreaStickyPanel, type MapAreaStickyPanelProps };
