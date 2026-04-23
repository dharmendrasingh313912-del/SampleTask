"use client";

import { Button } from "@/components/atoms/button/button";
import { useAuthDialog } from "@/contexts/auth-dialog-context";

function GuestRecommendBusiness() {
  const { openLogin } = useAuthDialog();

  return (
    <div className="my-4 flex flex-row items-center gap-6" data-testid="recommend-business-section">
      <h4 className="font-secondary text-base font-bold">Do you recommend this business?</h4>
      <div className="flex flex-row gap-3">
        <Button
          variant="secondary"
          size="xl"
          className="text-foreground bg-gray-200 font-semibold"
          onClick={openLogin}
          data-testid="recommend-yes-button"
        >
          Yes
        </Button>
        <Button
          variant="secondary"
          size="xl"
          className="text-foreground bg-gray-200 font-semibold"
          onClick={openLogin}
          data-testid="recommend-no-button"
        >
          No
        </Button>
        <Button
          variant="secondary"
          size="xl"
          className="text-foreground bg-gray-200 font-semibold"
          onClick={openLogin}
          data-testid="recommend-maybe-button"
        >
          Maybe
        </Button>
      </div>
    </div>
  );
}

export { GuestRecommendBusiness };
