import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { cn } from "@/utils/shadcn/cn";

type PrimaryPaginationProps = {
  page: number;
  totalPages: number;
  setPage: (page: number) => void;
};

function PrimaryPagination(props: PrimaryPaginationProps) {
  const { page, totalPages, setPage } = props;

  const handlePrevious = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisible = 9;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let startPage = Math.max(1, page - Math.floor(maxVisible / 2));
      const endPage = Math.min(totalPages, startPage + maxVisible - 1);

      if (endPage - startPage < maxVisible - 1) {
        startPage = Math.max(1, endPage - maxVisible + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={page === 1}
          className="mr-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Previous page"
          data-testid="pagination-previous"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        <div className="flex">
          {pageNumbers.map((pageNumber) => {
            const isActive = pageNumber === page;

            return (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={cn(
                  "h-11 w-11 cursor-pointer rounded text-base font-medium transition-colors",
                  isActive ? "bg-primary text-primary-foreground" : "text-secondary-foreground hover:bg-secondary"
                )}
                data-testid={`pagination-page-${pageNumber}`}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={page === totalPages}
          className="ml-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Next page"
          data-testid="pagination-next"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleNext}
        disabled={page === totalPages}
        className="bg-primary text-primary-foreground hover:bg-primary/90 shrink cursor-pointer rounded px-8 py-3 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 2xl:px-28"
        data-testid="pagination-next-page-button"
      >
        Next Page
      </button>
    </div>
  );
}

export { PrimaryPagination, type PrimaryPaginationProps };
