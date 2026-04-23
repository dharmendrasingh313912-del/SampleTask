import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type AlertCloseProps = ComponentProps<"button">;

function AlertClose(props: AlertCloseProps) {
  const { className, ...rest } = props;

  return (
    <button
      type="button"
      className={cn(
        "duration-standard flex-shrink-0 cursor-pointer rounded-full p-[10px] transition-colors hover:bg-gray-500/10",
        className
      )}
      {...rest}
    >
      <X className="size-6" />
    </button>
  );
}

export { AlertClose, type AlertCloseProps };
