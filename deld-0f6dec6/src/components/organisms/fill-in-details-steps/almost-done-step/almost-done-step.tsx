"use client";

import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/atoms/button/button";
import { getCompletionStatusQueryOptions } from "@/queries/business-accounts/get-completion-status-query-options";

function AlmostDoneStep() {
  const router = useRouter();
  const { data: completionStatus, isLoading } = useQuery(getCompletionStatusQueryOptions());

  useEffect(() => {
    if (!isLoading && completionStatus) {
      const allCompleted = completionStatus.businessHours && completionStatus.specialties && completionStatus.photos;
      if (allCompleted) {
        router.push("/biz/dashboard");
      }
    }
  }, [completionStatus, isLoading, router]);

  const handleContinue = () => {
    router.push("/biz/dashboard");
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 backdrop-blur-sm">
        <Loader2 className="text-primary h-12 w-12 animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="almost-done-step" className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Nice work, your setup is almost done</h1>
        <p className="mt-4 text-gray-600">You can come back anytime to finish setting up.</p>

        <div className="mt-8">
          <Button type="button" variant="primary" size="lg" onClick={handleContinue}>
            Continue to home
          </Button>
        </div>
      </div>
    </div>
  );
}

export { AlmostDoneStep };
