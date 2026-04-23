"use client";

import { ChevronDownIcon } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import { DropdownMenu } from "@/components/atoms/dropdown-menu/dropdown-menu";
import { DropdownMenuContent } from "@/components/atoms/dropdown-menu/dropdown-menu-content";
import { DropdownMenuItem } from "@/components/atoms/dropdown-menu/dropdown-menu-item";
import { DropdownMenuTrigger } from "@/components/atoms/dropdown-menu/dropdown-menu-trigger";
import { cn } from "@/utils/shadcn/cn";
import type { SortOption } from "./sort-collection-items";

type CollectionSortDropdownProps = ComponentPropsWithoutRef<"div"> & {
  sortBy: SortOption;
  onSortChange: (sortBy: SortOption) => void;
};

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "date-added", label: "Date Added" },
  { value: "name", label: "Name" },
  { value: "rating", label: "Rating" }
];

function CollectionSortDropdown({ sortBy, onSortChange, className, ...props }: CollectionSortDropdownProps) {
  const selectedSort = SORT_OPTIONS.find((option) => option.value === sortBy)?.label ?? "Date Added";

  return (
    <div className={cn("mb-3 flex items-center text-sm select-none", className)} {...props}>
      <div className="flex flex-row items-center gap-1">
        <p>Sort:</p>
        <DropdownMenu>
          <DropdownMenuTrigger
            className="flex cursor-pointer flex-row items-center"
            data-testid="collection-sort-dropdown-trigger"
          >
            <strong>{selectedSort}</strong>

            <ChevronDownIcon className="ml-1 h-3 w-3" strokeWidth={3} />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="center" data-testid="collection-sort-dropdown-content">
            {SORT_OPTIONS.map((option) => (
              <DropdownMenuItem
                key={option.value}
                selected={sortBy === option.value}
                onClick={() => onSortChange(option.value)}
                data-testid={`collection-sort-option-${option.value}`}
              >
                {option.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export { CollectionSortDropdown, type CollectionSortDropdownProps };
