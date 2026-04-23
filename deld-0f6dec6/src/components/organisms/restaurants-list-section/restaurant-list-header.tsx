import { ChevronDownIcon, InfoIcon } from "lucide-react";
import { DropdownMenu } from "@/components/atoms/dropdown-menu/dropdown-menu";
import { DropdownMenuContent } from "@/components/atoms/dropdown-menu/dropdown-menu-content";
import { DropdownMenuItem } from "@/components/atoms/dropdown-menu/dropdown-menu-item";
import { DropdownMenuTrigger } from "@/components/atoms/dropdown-menu/dropdown-menu-trigger";
import { Tooltip } from "@/components/atoms/tooltip/tooltip";
import { TooltipContent } from "@/components/atoms/tooltip/tooltip-content";
import { TooltipTrigger } from "@/components/atoms/tooltip/tooltip-trigger";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";
import type { RestaurantSortOption } from "@/models/restaurants/restaurant-sort-option";

type RestaurantListHeaderProps = {
  title: string;
  sort?: boolean;
  pretitle?: string;
};

const SORT_OPTIONS: { value: RestaurantSortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "highest-rated", label: "Highest Rated" },
  { value: "most-reviewed", label: "Most Reviewed" },
  { value: "newest", label: "Newest" }
];

function RestaurantListHeader(props: RestaurantListHeaderProps) {
  const { title, sort = false, pretitle } = props;
  const { params, actions } = useRestaurantsSearch();
  const selectedSort = SORT_OPTIONS.find((option) => option.value === params.sort)?.label ?? "Recommended";

  return (
    <div className="mb-3 ml-6 flex items-center justify-between gap-6">
      <div className="flex flex-col">
        {pretitle && <p className="text-secondary-foreground text-xs font-bold">{pretitle}</p>}
        <h2 className="text-2xl font-extrabold">{title}</h2>
      </div>

      {sort && (
        <div className="flex shrink-0 grow-0 basis-[185px] items-center justify-end text-sm 2xl:self-end">
          <div className="flex flex-row items-center gap-1">
            <p>Sort:</p>
            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex shrink-0 cursor-pointer flex-row items-center justify-between"
                data-testid="sort-dropdown-trigger"
              >
                <strong className="truncate whitespace-nowrap">{selectedSort}</strong>

                <ChevronDownIcon className="ml-1 h-3 w-3" strokeWidth={3} />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="center" data-testid="sort-dropdown-content">
                {SORT_OPTIONS.map((option) => (
                  <DropdownMenuItem
                    key={option.value}
                    selected={params.sort === option.value}
                    onClick={() => actions.setSort(option.value)}
                    data-testid={`sort-option-${option.value}`}
                  >
                    {option.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Tooltip>
              <TooltipTrigger asChild data-testid="sort-info-trigger">
                <InfoIcon className="ml-2 h-4 w-4" />
              </TooltipTrigger>
              <TooltipContent className="max-w-[250px]" data-testid="sort-info-tooltip">
                <p>Sorts Results based on factors like search terms, distance, and ratings.</p>
                <a href="#" className="font-extrabold text-sky-300" data-testid="sort-info-learn-more-link">
                  Learn more
                </a>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      )}
    </div>
  );
}

export { RestaurantListHeader };
