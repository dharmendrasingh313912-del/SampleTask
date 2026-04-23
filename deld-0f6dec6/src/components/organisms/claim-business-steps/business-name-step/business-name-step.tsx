"use client";

import { useRouter } from "next/navigation";
import { Field } from "@/components/atoms/field/field";
import { Input } from "@/components/atoms/input/input";
import { Label } from "@/components/atoms/label/label";
import { ClaimBusinessStep, useClaimBusiness } from "@/contexts/claim-business-context";

function BusinessNameStep() {
  const context = useClaimBusiness();
  const router = useRouter();

  if (context.step !== ClaimBusinessStep.BusinessName) {
    router.push("/");
    return;
  }

  const businessName = context.formData.businessName;
  const showSuggestion = businessName.trim().length > 0;

  function handleBusinessNameChange(value: string) {
    if (context.step === ClaimBusinessStep.BusinessName) {
      context.updateBusinessName(value);
    }
  }

  function handleSuggestionClick() {
    if (context.step === ClaimBusinessStep.BusinessName) {
      context.goToNextStep();
    }
  }

  return (
    <>
      <h2 className="mb-2 text-4xl font-bold">Hello! Let&#39;s start with your business name!</h2>
      <p className="text-md mb-8 text-gray-600">Search or add your business name.</p>

      <Field>
        <Label htmlFor="business-name">Your business name</Label>
        <div className="relative">
          <Input
            id="business-name"
            type="text"
            value={businessName}
            onChange={(e) => handleBusinessNameChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && showSuggestion) {
                e.preventDefault();
                handleSuggestionClick();
              }
            }}
            placeholder="Enter business name"
            autoComplete="off"
            maxLength={64}
            data-testid="business-name-input"
          />

          {showSuggestion && (
            <button
              type="button"
              onClick={handleSuggestionClick}
              className="focus-visible:border-ring-input focus-visible:ring-ring-input/50 absolute top-full right-0 left-0 z-10 mt-2 cursor-pointer rounded-sm border border-gray-200 bg-white p-4 text-left shadow-lg transition-all outline-none hover:bg-gray-50 focus-visible:ring-1"
              data-testid="business-name-suggestion-button"
            >
              <div className="truncate font-bold">{businessName}</div>
              <div className="text-sm text-gray-600">Add business with this name</div>
            </button>
          )}
        </div>
      </Field>
    </>
  );
}

export { BusinessNameStep };
