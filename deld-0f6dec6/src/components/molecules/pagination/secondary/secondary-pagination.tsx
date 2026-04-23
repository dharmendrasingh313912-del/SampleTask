import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/utils/shadcn/cn";

type SecondaryPaginationProps = ComponentProps<"div"> & {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function SecondaryPagination(props: SecondaryPaginationProps) {
  const { currentPage, totalPages, onPageChange, className, ...rest } = props;

  const pageNumbers = Array.from({ length: Math.min(10, totalPages) }, (_, i) => i + 1);
  const isPrevDisabled = currentPage === 1;
  const isNextDisabled = currentPage === totalPages;

  const handlePrevious = () => {
    if (!isPrevDisabled) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (!isNextDisabled) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    if (page !== currentPage) {
      onPageChange(page);
    }
  };

  return (
    <div className={cn("flex flex-row items-center justify-between gap-6", className)} {...rest}>
      <div className="flex flex-row items-center gap-0">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isPrevDisabled}
          aria-label="Previous page"
          data-testid="pagination-previous"
          className={cn(
            "flex h-[30px] w-[26px] items-center justify-center transition-colors",
            isPrevDisabled ? "cursor-not-allowed text-gray-100" : "hover:text-foreground cursor-pointer text-gray-500"
          )}
        >
          <ChevronLeft size={20} className="stroke-[2.5]" />
        </button>

        {pageNumbers.map((pageNumber) => {
          const isCurrentPage = pageNumber === currentPage;
          return (
            <button
              key={pageNumber}
              type="button"
              onClick={() => handlePageClick(pageNumber)}
              disabled={isCurrentPage}
              data-testid={`pagination-page-${pageNumber}`}
              className={cn(
                "flex h-[30px] w-[26px] items-center justify-center text-base transition-colors",
                isCurrentPage ?
                  "text-foreground cursor-default font-extrabold"
                : "text-secondary-foreground hover:text-foreground cursor-pointer font-medium"
              )}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          type="button"
          onClick={handleNext}
          disabled={isNextDisabled}
          aria-label="Next page"
          data-testid="pagination-next"
          className={cn(
            "flex h-[30px] w-[26px] items-center justify-center transition-colors",
            isNextDisabled ? "cursor-not-allowed text-gray-100" : "hover:text-foreground cursor-pointer text-gray-500"
          )}
        >
          <ChevronRight size={20} className="stroke-[2.5]" />
        </button>
      </div>

      <span className="text-secondary-foreground text-sm font-medium" data-testid="pagination-info">
        {currentPage} of {totalPages}
      </span>
    </div>
  );
}

export { SecondaryPagination, type SecondaryPaginationProps };
