"use client";

import { useDebouncedCallback } from "@react-hookz/web";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Field } from "@/components/atoms/field/field";
import { Input } from "@/components/atoms/input/input";
import { Label } from "@/components/atoms/label/label";
import { restaurantCategoriesQueryOptions } from "@/queries/restaurants/categories/client-side";

type CategorySelectorProps = {
  selectedCategories: string[];
  onAddCategory: (category: string) => void;
  onRemoveCategory: (category: string) => void;
  maxCategories?: number;
  showLabel?: boolean;
  showDescription?: boolean;
  showSelectedCategories?: boolean;
};

function CategorySelector({
  selectedCategories,
  onAddCategory,
  onRemoveCategory,
  maxCategories = 3,
  showLabel = true,
  showDescription = true,
  showSelectedCategories = true
}: CategorySelectorProps) {
  const [categoryInput, setCategoryInput] = useState("");
  const [debouncedCategoryFilter, setDebouncedCategoryFilter] = useState("");

  const { data: categories = [], isFetched } = useQuery({
    ...restaurantCategoriesQueryOptions(debouncedCategoryFilter || undefined),
    enabled: debouncedCategoryFilter.trim().length > 0
  });

  const debouncedSetFilter = useDebouncedCallback(
    (value: string) => {
      setDebouncedCategoryFilter(value);
    },
    [],
    500
  );

  const maxCategoriesReached = selectedCategories.length >= maxCategories;

  const handleAddCategory = (category: string) => {
    if (maxCategoriesReached || selectedCategories.includes(category)) {
      return;
    }

    onAddCategory(category);
    setCategoryInput("");
    setDebouncedCategoryFilter("");
  };

  const filteredCategories = categories.filter((category) => !selectedCategories.includes(category));

  const showSuggestions = categoryInput.trim().length > 0 && !maxCategoriesReached && filteredCategories.length > 0;
  const showNoResults =
    categoryInput.trim().length > 0 && !maxCategoriesReached && isFetched && categories.length === 0;

  const handleCategoryInputChange = (value: string) => {
    setCategoryInput(value);
    debouncedSetFilter(value);
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;

    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const index = lowerText.indexOf(lowerQuery);

    if (index === -1) return text;

    const before = text.slice(0, index);
    const match = text.slice(index, index + query.length);
    const after = text.slice(index + query.length);

    return (
      <>
        {before}
        <strong>{match}</strong>
        {after}
      </>
    );
  };

  return (
    <>
      <Field>
        {showLabel && <Label htmlFor="business-category">Business categories</Label>}
        <div className="relative">
          <Input
            id="business-category"
            type="text"
            value={categoryInput}
            onChange={(e) => handleCategoryInputChange(e.target.value)}
            placeholder="Enter category name"
            autoComplete="off"
            disabled={maxCategoriesReached}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showSuggestions}
            aria-controls="category-listbox"
            maxLength={64}
            data-testid="category-input"
          />

          {showSuggestions && (
            <div
              id="category-listbox"
              role="listbox"
              className="absolute top-full right-0 left-0 z-10 mt-2 max-h-60 overflow-y-auto rounded-sm border border-gray-200 bg-white p-2 shadow-lg"
              data-testid="category-suggestions-list"
            >
              {filteredCategories.map((category, index) => (
                <button
                  key={category}
                  id={`category-option-${index}`}
                  type="button"
                  onClick={() => handleAddCategory(category)}
                  className={`focus-visible:border-ring focus-visible:ring-ring/50 w-full cursor-pointer rounded-sm border border-transparent p-2 pl-4 text-left transition-all outline-none hover:bg-gray-50 focus-visible:bg-gray-50 focus-visible:ring-[3px]`}
                  data-testid={`category-option-${category}`}
                >
                  <span>{highlightMatch(category, categoryInput)}</span>
                </button>
              ))}
            </div>
          )}

          {showNoResults && (
            <div
              className="absolute top-full right-0 left-0 z-10 mt-2 rounded-sm border border-gray-200 bg-white p-4 shadow-lg"
              data-testid="category-no-results"
            >
              <p className="text-sm text-gray-600">The categories entered are invalid</p>
            </div>
          )}
        </div>
        {showDescription && <p className="text-xs text-gray-600">You can always edit and add more later.</p>}
      </Field>

      {showSelectedCategories && selectedCategories.length > 0 && (
        <div className="mt-6" data-testid="selected-categories-list">
          <div className="flex flex-wrap gap-2">
            {selectedCategories.map((category) => (
              <button
                key={category}
                type="button"
                className="flex cursor-pointer items-center gap-2 rounded-full border border-blue-700 bg-blue-200 px-3 py-1 text-xs font-bold text-blue-700 transition-colors"
                onClick={() => onRemoveCategory(category)}
                data-testid={`selected-category-${category}`}
              >
                <span>{category}</span>
                <span className="text-blue-800">✕</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export { CategorySelector };
