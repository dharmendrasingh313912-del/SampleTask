import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type SecondaryPaginationFallbackProps = ComponentProps<"div">;

function SecondaryPaginationFallback(props: SecondaryPaginationFallbackProps) {
  const { className, ...rest } = props;

  return (
    <div className={cn("flex flex-row items-center justify-between gap-6", className)} {...rest}>
      <div className="flex flex-row items-center gap-0">
        <div className="flex h-[30px] w-[26px] items-center justify-center text-gray-100">
          <ChevronLeft size={20} className="stroke-[2.5]" />
        </div>

        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className="flex h-[30px] w-[26px] items-center justify-center">
            <div className="h-4 w-2 animate-pulse rounded bg-gray-200" />
          </div>
        ))}

        <div className="flex h-[30px] w-[26px] items-center justify-center text-gray-100">
          <ChevronRight size={20} className="stroke-[2.5]" />
        </div>
      </div>

      <div className="flex h-5 w-16 items-center">
        <div className="h-[70%] w-full animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}

export { SecondaryPaginationFallback, type SecondaryPaginationFallbackProps };
