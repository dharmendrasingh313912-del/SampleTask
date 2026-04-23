"use client";

import { Bookmark } from "lucide-react";
import { Button } from "@/components/atoms/button/button";
import { useAuthDialog } from "@/contexts/auth-dialog-context";

function GuestSaveActionButton() {
  const { openLogin } = useAuthDialog();

  return (
    <Button variant="outline" size="xl" onClick={openLogin} data-testid="restaurant-save-button-guest">
      <Bookmark className="size-6" />
      Save
    </Button>
  );
}

export { GuestSaveActionButton };
