"use client";

import type { CSSProperties } from "react";
import { BusinessUserAvatar } from "@/components/molecules/business-user-avatar/business-user-avatar";
import { BUSINESS_HEADER_HEIGHT } from "@/config/ui/header";
import type { BusinessAccount } from "@/models/business-accounts/business-account";
import { BusinessHeaderLogo } from "./sub-components/business-header-logo";
import { HeaderRoot } from "./sub-components/header-root";

type BusinessHeaderProps = {
  businessAccount: BusinessAccount | null;
};

function BusinessHeader(props: BusinessHeaderProps) {
  const { businessAccount } = props;

  return (
    <HeaderRoot
      className="flex items-center py-0"
      data-testid="business-header"
      style={{ "--header-height": `${BUSINESS_HEADER_HEIGHT}px` } as CSSProperties}
    >
      <div className="mx-auto flex max-w-[1400px] flex-1 items-center gap-3">
        <BusinessHeaderLogo />
        <span className="text-secondary-foreground text-lg font-medium">for business</span>
        <div className="flex-1" />
        {businessAccount && <BusinessUserAvatar businessAccount={businessAccount} />}
      </div>
    </HeaderRoot>
  );
}

export { BusinessHeader };
