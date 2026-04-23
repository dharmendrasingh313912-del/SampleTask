"use client";

import { HeaderLogo } from "./sub-components/header-logo";
import { HeaderRoot } from "./sub-components/header-root";
import { HeaderUserSection } from "./sub-components/header-user-section";

function BasicHeader() {
  return (
    <HeaderRoot className="flex items-center justify-between gap-10" data-testid="basic-header">
      <HeaderLogo />
      <HeaderUserSection />
    </HeaderRoot>
  );
}

export { BasicHeader };
