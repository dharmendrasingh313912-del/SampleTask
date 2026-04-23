"use client";

import * as AvatarPrimitive from "@radix-ui/react-avatar";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type AvatarImageProps = ComponentProps<typeof AvatarPrimitive.Image>;

function AvatarImage(props: AvatarImageProps) {
  const { className, ...rest } = props;

  return (
    <AvatarPrimitive.Image data-slot="avatar-image" className={cn("aspect-square size-full", className)} {...rest} />
  );
}

export { AvatarImage, type AvatarImageProps };
