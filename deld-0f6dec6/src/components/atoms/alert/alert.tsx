import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

const alertVariants = cva("relative flex flex-row items-center gap-3 rounded border-l-8 px-4 py-[14px]", {
  variants: {
    variant: {
      info: "border-l-[rgb(26,109,195)] bg-[rgb(225,244,254)] text-foreground [&>[data-slot=alert-icon]_svg]:text-[rgb(26,109,195)]"
    }
  },
  defaultVariants: {
    variant: "info"
  }
});

type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants>;

function Alert(props: AlertProps) {
  const { className, variant, ...rest } = props;

  return <div data-slot="alert" role="alert" className={cn(alertVariants({ variant }), className)} {...rest} />;
}

export { Alert, type AlertProps };
