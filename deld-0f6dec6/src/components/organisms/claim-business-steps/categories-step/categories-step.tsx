"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/atoms/button/button";
import { BackButton } from "@/components/molecules/back-button/back-button";
import { CategorySelector } from "@/components/molecules/category-selector/category-selector";
import { ClaimBusinessStep, useClaimBusiness } from "@/contexts/claim-business-context";

function CategoriesStep() {
  const context = useClaimBusiness();
  const router = useRouter();

  if (context.step !== ClaimBusinessStep.Categories) {
    router.push("/");
    return;
  }

  const selectedCategories = context.formData.categories;

  const handleAddCategory = (category: string) => {
    context.updateCategories([...selectedCategories, category]);
  };

  const handleRemoveCategory = (category: string) => {
    context.updateCategories(selectedCategories.filter((c) => c !== category));
  };

  return (
    <>
      <BackButton onClick={context.goBack} data-testid="categories-step-back-button" />

      <h2 className="mb-2 text-4xl font-bold">Choose the categories that best describe your business</h2>
      <p className="text-md mb-8 text-gray-600">You can add up to 3 categories</p>

      <CategorySelector
        selectedCategories={selectedCategories}
        onAddCategory={handleAddCategory}
        onRemoveCategory={handleRemoveCategory}
        maxCategories={3}
      />

      <div className="mt-8">
        <Button
          onClick={context.goToNextStep}
          disabled={selectedCategories.length === 0}
          data-testid="categories-step-continue-button"
        >
          Continue
        </Button>
      </div>
    </>
  );
}

export { CategoriesStep };
