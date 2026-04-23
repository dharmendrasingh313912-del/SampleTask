"use client";

import { SearchBar } from "../../molecules/search-bar/search-bar";
import { DeldBusinessButton } from "./sub-components/deld-business-button";
import { HeaderLogo } from "./sub-components/header-logo";
import { HeaderRoot } from "./sub-components/header-root";
import { HeaderUserSection } from "./sub-components/header-user-section";

function SearchBarHeader() {
  return (
    <HeaderRoot
      className="grid grid-cols-[1fr_minmax(auto,500px)_1fr] items-center gap-10 2xl:grid-cols-[1fr_minmax(auto,750px)_1fr]"
      data-testid="search-bar-header"
    >
      <HeaderLogo />
      <div className="flex translate-x-8 justify-center">
        <SearchBar />
      </div>
      <div className="flex items-center justify-end gap-3">
        <DeldBusinessButton />
        <HeaderUserSection />
      </div>
    </HeaderRoot>
  );
}

export { SearchBarHeader };
