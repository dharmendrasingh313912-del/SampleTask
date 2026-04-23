"use client";

import { setCookie } from "cookies-next/client";
import { Info } from "lucide-react";
import { useState } from "react";
import { Alert } from "@/components/atoms/alert/alert";
import { AlertClose } from "@/components/atoms/alert/alert-close";
import { AlertContent } from "@/components/atoms/alert/alert-content";
import { AlertIcon } from "@/components/atoms/alert/alert-icon";

type ReviewsAlertProps = {
  initialValue: boolean;
};

function ReviewsAlert({ initialValue }: ReviewsAlertProps) {
  const [isClosed, setIsClosed] = useState(initialValue);

  const handleClose = () => {
    setCookie("reviews-alert-closed", "true");
    setIsClosed(true);
  };

  if (isClosed) {
    return null;
  }

  return (
    <Alert variant="info" className="mb-8" data-testid="reviews-alert">
      <AlertIcon>
        <Info className="size-6" />
      </AlertIcon>
      <AlertContent>
        <strong>Your trust is our priority</strong>, so businesses can&apos;t pay to alter or remove their reviews.{" "}
        <a href="#" className="font-semibold text-sky-700" data-testid="reviews-alert-learn-more">
          Learn more about reviews.
        </a>
      </AlertContent>
      <AlertClose onClick={handleClose} data-testid="reviews-alert-close" />
    </Alert>
  );
}

export { ReviewsAlert, type ReviewsAlertProps };
