"use client";

import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogClose } from "@/components/atoms/dialog/dialog-close";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { DialogFooter } from "@/components/atoms/dialog/dialog-footer";
import { DialogHeader } from "@/components/atoms/dialog/dialog-header";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { CategorySelector } from "@/components/molecules/category-selector/category-selector";
import { updateCategoriesMutationOptions } from "@/mutations/business-accounts/update-categories-mutation-options";

type EditCategoriesDialogProps = {
  currentCategories: string[];
  trigger: ReactNode;
};

function EditCategoriesDialog({ currentCategories, trigger }: EditCategoriesDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [serverError, setServerError] = useState<string | null>(null);

  const updateCategoriesMutation = useMutation({
    ...updateCategoriesMutationOptions(),
    onSuccess: () => {
      setServerError(null);
      setOpen(false);
      router.refresh();
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response?.data?.message) {
        setServerError(error.response.data.message);
      } else {
        setServerError("An error occurred. Please try again.");
      }
    }
  });

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      setSelectedCategories(currentCategories);
      setServerError(null);
    }
  };

  const handleAddCategory = (category: string) => {
    setSelectedCategories((prev) => [...prev, category]);
  };

  const handleRemoveCategory = (category: string) => {
    setSelectedCategories((prev) => prev.filter((c) => c !== category));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    updateCategoriesMutation.mutate({ categories: selectedCategories });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent data-testid="edit-categories-dialog">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Categories</DialogTitle>
          </DialogHeader>

          <div className="mt-4">
            <p className="text-sm text-gray-600">
              Edit categories to help customers find your business on Deld and request your services.
            </p>

            <div className="mt-6">
              <CategorySelector
                selectedCategories={selectedCategories}
                onAddCategory={handleAddCategory}
                onRemoveCategory={handleRemoveCategory}
                maxCategories={3}
                showDescription={false}
              />
            </div>

            {serverError && (
              <div className="mt-4 rounded-sm bg-red-50 p-4" data-testid="error-message">
                <p className="text-sm text-red-800">{serverError}</p>
              </div>
            )}
          </div>

          <DialogFooter className="mt-6">
            <DialogClose asChild>
              <Button variant="secondary" size="lg" type="button" data-testid="cancel-button">
                Cancel
              </Button>
            </DialogClose>
            <Button
              variant="primary"
              size="lg"
              type="submit"
              disabled={selectedCategories.length === 0 || updateCategoriesMutation.isPending}
              data-testid="save-categories-button"
            >
              {updateCategoriesMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { EditCategoriesDialog };
