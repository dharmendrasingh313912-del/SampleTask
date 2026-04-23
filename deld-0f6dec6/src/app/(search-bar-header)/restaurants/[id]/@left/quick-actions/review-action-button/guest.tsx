"use client";

import { Star } from "lucide-react";
import { Button } from "@/components/atoms/button/button";
import { useAuthDialog } from "@/contexts/auth-dialog-context";

function GuestReviewActionButton() {
  const { openLogin } = useAuthDialog();

  return (
    <Button variant="primary" size="xl" onClick={openLogin}>
      <Star className="size-6" />
      Write a review
    </Button>
  );
}

export { GuestReviewActionButton };
