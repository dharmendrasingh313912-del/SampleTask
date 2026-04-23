import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type ReviewTextProps = ComponentProps<"p"> & {
  text: string;
};

function ReviewText(props: ReviewTextProps) {
  const { text, className, ...rest } = props;

  return (
    <p className={cn("text-sm font-medium wrap-break-word", className)} {...rest}>
      {text}
    </p>
  );
}

export { ReviewText, type ReviewTextProps };
