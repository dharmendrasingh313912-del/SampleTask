"use client";

import type { ReactNode } from "react";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";

type ItemProps = {
  children: ReactNode;
};

function Item(props: ItemProps) {
  const { children } = props;
  return <li className="text-sm font-medium">{children}</li>;
}

type SuggestionsListProps = {
  onClearLocation: () => void;
};

function SuggestionsList(props: SuggestionsListProps) {
  const { onClearLocation } = props;

  return (
    <ul className="mb-6 flex flex-col gap-2">
      <Item>
        <a
          href="#"
          className="font-bold"
          onClick={(e) => {
            e.preventDefault();
            onClearLocation();
          }}
          data-testid="try-larger-search-area-link"
        >
          Try a larger search area
        </a>
      </Item>
      <Item>Try a different location</Item>
      <Item>Check the spelling or try alternate spellings</Item>
      <Item>Try a more general search, e.g. &quot;pizza&quot; instead of &quot;pepperoni&quot;</Item>
    </ul>
  );
}

function NoResultsForSearchTerm() {
  const { actions } = useRestaurantsSearch();

  const handleClearLocation = () => {
    actions.setLocation(null);
  };

  return (
    <div className="flex flex-col gap-2 pt-6 pb-12" data-testid="no-results-for-search-term">
      <div className="mx-6">
        <p className="mb-4 text-sm font-extrabold">Suggestions for improving your results:</p>
        <SuggestionsList onClearLocation={handleClearLocation} />
        <p className="text-secondary-foreground text-sm font-medium">
          Got search feedback?{" "}
          <a href="#" className="font-semibold" data-testid="help-us-improve-link">
            Help us improve.
          </a>
        </p>
      </div>
    </div>
  );
}

export { NoResultsForSearchTerm };
