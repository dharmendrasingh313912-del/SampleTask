"use client";

import * as AvatarPrimitive from "@radix-ui/react-avatar";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type AvatarProps = ComponentProps<typeof AvatarPrimitive.Root>;

function Avatar(props: AvatarProps) {
  const { className, ...rest } = props;

  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn("relative flex size-8 shrink-0 overflow-hidden rounded-full", className)}
      {...rest}
    />
  );
}

export { Avatar, type AvatarProps };
