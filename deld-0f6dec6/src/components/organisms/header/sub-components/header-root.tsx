import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { HEADER_HEIGHT } from "@/config/ui/header";
import { cn } from "@/utils/shadcn/cn";

type HeaderRootProps = ComponentPropsWithoutRef<"header"> & {
  children: ReactNode;
};

function HeaderRoot(props: HeaderRootProps) {
  const { children, className, style, ...rest } = props;

  return (
    <header
      style={{ "--header-height": `${HEADER_HEIGHT}px`, ...style } as CSSProperties}
      className={cn(
        "z-header bg-background border-divider sticky top-0 right-0 left-0 h-(--header-height) border-b px-10 py-6",
        className
      )}
      {...rest}
    >
      {children}
    </header>
  );
}

export { HeaderRoot };
