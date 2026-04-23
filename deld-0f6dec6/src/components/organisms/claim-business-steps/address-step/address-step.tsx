"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Field } from "@/components/atoms/field/field";
import { Input } from "@/components/atoms/input/input";
import { Label } from "@/components/atoms/label/label";
import { BackButton } from "@/components/molecules/back-button/back-button";
import { ClaimBusinessStep, useClaimBusiness } from "@/contexts/claim-business-context";
import { CANADIAN_PROVINCES, COUNTRIES, US_STATES } from "./address-constants";
import { useAddressStepForm } from "./use-address-step-form";

function AddressStep() {
  const context = useClaimBusiness();
  const router = useRouter();
  const savedAddress = context.step === ClaimBusinessStep.Address ? context.formData.address : undefined;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useAddressStepForm(savedAddress);

  const [countryInput, setCountryInput] = useState(savedAddress?.country ?? "Canada");
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [stateInput, setStateInput] = useState(savedAddress?.state ?? "");
  const [showStateDropdown, setShowStateDropdown] = useState(false);

  if (context.step !== ClaimBusinessStep.Address) {
    router.push("/");
    return;
  }

  const handleCountrySelect = (country: string) => {
    setValue("country", country, { shouldValidate: true });
    setCountryInput(country);
    setShowCountryDropdown(false);
    setStateInput("");
    setValue("state", "");
    setValue("zipCode", "");
  };

  const handleStateSelect = (state: string) => {
    setValue("state", state, { shouldValidate: true });
    setStateInput(state);
    setShowStateDropdown(false);
  };

  const stateLabel = countryInput === "Canada" ? "Province" : "State";
  const statePlaceholder = countryInput === "Canada" ? "Select province" : "Select state";
  const zipCodeLabel = countryInput === "Canada" ? "Postal Code" : "ZIP Code";
  const zipCodePlaceholder = countryInput === "Canada" ? "Postal Code" : "ZIP Code";
  const availableStates = countryInput === "Canada" ? CANADIAN_PROVINCES : US_STATES;
  const filteredStates = availableStates.filter((state) => state.toLowerCase().includes(stateInput.toLowerCase()));
  const isValidStateSelected = (availableStates as readonly string[]).includes(stateInput);

  function onSubmit(data: {
    address?: string;
    aptSuiteOther?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  }) {
    if (context.step === ClaimBusinessStep.Address) {
      context.goToNextStep(data);
    }
  }

  return (
    <>
      <BackButton onClick={context.goBack} data-testid="address-step-back-button" />

      <h2 className="mb-2 text-4xl font-bold">What&#39;s your business address?</h2>
      <p className="text-md mb-8 text-gray-600">Add your business location details.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="address-step-form">
        <Field>
          <Label htmlFor="address">Address (optional)</Label>
          <Input
            id="address"
            type="text"
            placeholder="Enter street address"
            autoComplete="address-line1"
            aria-invalid={!!errors.address}
            maxLength={128}
            data-testid="address-input"
            {...register("address")}
          />
          {errors.address && (
            <p className="mt-2 text-sm text-red-600" data-testid="address-error">
              {errors.address.message}
            </p>
          )}
        </Field>

        <Field>
          <Label htmlFor="aptSuiteOther">Apt, Suite, Other (optional)</Label>
          <Input
            id="aptSuiteOther"
            type="text"
            placeholder="Apartment, suite, unit, etc."
            autoComplete="address-line2"
            aria-invalid={!!errors.aptSuiteOther}
            maxLength={64}
            data-testid="apt-suite-input"
            {...register("aptSuiteOther")}
          />
          {errors.aptSuiteOther && (
            <p className="mt-2 text-sm text-red-600" data-testid="apt-suite-error">
              {errors.aptSuiteOther.message}
            </p>
          )}
        </Field>

        <Field>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            type="text"
            placeholder="Enter city"
            autoComplete="address-level2"
            aria-invalid={!!errors.city}
            maxLength={64}
            data-testid="city-input"
            {...register("city")}
          />
          {errors.city && (
            <p className="mt-2 text-sm text-red-600" data-testid="city-error">
              {errors.city.message}
            </p>
          )}
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field>
            <Label htmlFor="state">{stateLabel}</Label>
            <div className="relative">
              <Input
                id="state"
                type="text"
                placeholder={statePlaceholder}
                autoComplete="address-level1"
                aria-invalid={!!errors.state}
                maxLength={64}
                value={stateInput}
                onChange={(e) => {
                  setStateInput(e.target.value);
                  setValue("state", e.target.value);
                  setShowStateDropdown(true);
                }}
                onFocus={() => {
                  setShowStateDropdown(true);
                }}
                onClick={() => {
                  if (isValidStateSelected) {
                    setStateInput("");
                    setValue("state", "");
                    setShowStateDropdown(true);
                  }
                }}
                onBlur={() => setTimeout(() => setShowStateDropdown(false), 200)}
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={showStateDropdown && filteredStates.length > 0}
                aria-controls="state-listbox"
                readOnly={isValidStateSelected}
                data-testid="state-input"
              />

              {showStateDropdown && filteredStates.length > 0 && (
                <div
                  id="state-listbox"
                  role="listbox"
                  className="absolute top-full right-0 left-0 z-10 mt-2 max-h-60 overflow-y-auto rounded-sm border border-gray-200 bg-white p-2 shadow-lg"
                  data-testid="state-dropdown"
                >
                  {filteredStates.map((state, index) => (
                    <button
                      key={state}
                      id={`state-option-${index}`}
                      type="button"
                      onClick={() => handleStateSelect(state)}
                      className="focus-visible:border-ring-input focus-visible:ring-ring-input/50 w-full cursor-pointer rounded-sm border border-transparent p-2 pl-4 text-left transition-all outline-none focus-visible:ring-1"
                      data-testid={`state-option-${state}`}
                    >
                      {state}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {errors.state && (
              <p className="mt-2 text-sm text-red-600" data-testid="state-error">
                {errors.state.message}
              </p>
            )}
          </Field>

          <Field>
            <Label htmlFor="zipCode">{zipCodeLabel}</Label>
            <Input
              id="zipCode"
              type="text"
              placeholder={zipCodePlaceholder}
              autoComplete="postal-code"
              aria-invalid={!!errors.zipCode}
              maxLength={16}
              data-testid="zip-code-input"
              {...register("zipCode")}
            />
            {errors.zipCode && (
              <p className="mt-2 text-sm text-red-600" data-testid="zip-code-error">
                {errors.zipCode.message}
              </p>
            )}
          </Field>
        </div>

        <Field>
          <Label htmlFor="country">Country</Label>
          <div className="relative">
            <Input
              id="country"
              type="text"
              placeholder="Select country"
              autoComplete="country-name"
              aria-invalid={!!errors.country}
              maxLength={64}
              value={countryInput}
              onFocus={() => setShowCountryDropdown(true)}
              onBlur={() => setTimeout(() => setShowCountryDropdown(false), 200)}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={showCountryDropdown}
              aria-controls="country-listbox"
              readOnly
              data-testid="country-input"
            />

            {showCountryDropdown && (
              <div
                id="country-listbox"
                role="listbox"
                className="absolute top-full right-0 left-0 z-10 mt-2 max-h-60 overflow-y-auto rounded-sm border border-gray-200 bg-white p-2 shadow-lg"
                data-testid="country-dropdown"
              >
                {COUNTRIES.map((country, index) => (
                  <button
                    key={country}
                    id={`country-option-${index}`}
                    type="button"
                    onClick={() => handleCountrySelect(country)}
                    className="focus-visible:border-ring-input focus-visible:ring-ring-input/50 w-full cursor-pointer rounded-sm border border-transparent p-2 pl-4 text-left transition-all outline-none focus-visible:ring-1"
                    data-testid={`country-option-${country}`}
                  >
                    {country}
                  </button>
                ))}
              </div>
            )}
          </div>
          {errors.country && (
            <p className="mt-2 text-sm text-red-600" data-testid="country-error">
              {errors.country.message}
            </p>
          )}
        </Field>

        <Button type="submit" className="mt-6 cursor-pointer" size="lg" data-testid="address-step-continue-button">
          Continue
        </Button>
      </form>
    </>
  );
}

export { AddressStep };
