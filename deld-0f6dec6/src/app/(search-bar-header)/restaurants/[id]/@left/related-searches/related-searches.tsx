"use client";

import { Search } from "lucide-react";
import { Pill } from "@/components/atoms/pill/pill";
import { generateRelatedSearches, type RelatedSearchTerm } from "./generate-related-searches";
import { useSearchTermClick } from "./use-search-term-click";

type RelatedSearchesProps = {
  cuisines: string[];
};

function RelatedSearches({ cuisines }: RelatedSearchesProps) {
  const searches: RelatedSearchTerm[] = generateRelatedSearches(cuisines);
  const handleSearchClick = useSearchTermClick();

  return (
    <section className="my-8" data-testid="related-searches-section">
      <h2 className="font-secondary mb-6 text-[28px] font-bold">People also searched for</h2>

      <div className="flex flex-row flex-wrap gap-3" data-testid="related-searches-container">
        {searches.map((searchTerm: RelatedSearchTerm, index: number) => (
          <Pill
            key={searchTerm.value}
            size="large"
            onClick={() => handleSearchClick(searchTerm)}
            data-testid={`related-search-${index}`}
            asChild
          >
            <button>
              <Search className="size-4" strokeWidth={2.5} />
              {searchTerm.label}
            </button>
          </Pill>
        ))}
      </div>
    </section>
  );
}

export { RelatedSearches, type RelatedSearchesProps };
