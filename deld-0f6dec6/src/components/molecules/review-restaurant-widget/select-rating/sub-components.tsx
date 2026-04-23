import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/shadcn/cn";

type SelectRatingContainerProps = ComponentPropsWithoutRef<"div">;

function SelectRatingContainer({ className, children, ...props }: SelectRatingContainerProps) {
  return (
    <div className={cn("flex flex-1 flex-col gap-2", className)} {...props}>
      {children}
    </div>
  );
}

type SelectRatingRowProps = ComponentPropsWithoutRef<"div">;

function SelectRatingRow({ className, children, ...props }: SelectRatingRowProps) {
  return (
    <div className={cn("flex flex-row items-center gap-2", className)} {...props}>
      {children}
    </div>
  );
}

type SelectRatingLabelProps = ComponentPropsWithoutRef<"span">;

function SelectRatingLabel({ className, children, ...props }: SelectRatingLabelProps) {
  return (
    <span className={cn("text-sm font-normal", className)} {...props}>
      {children}
    </span>
  );
}

export {
  SelectRatingContainer,
  type SelectRatingContainerProps,
  SelectRatingLabel,
  type SelectRatingLabelProps,
  SelectRatingRow,
  type SelectRatingRowProps
};
