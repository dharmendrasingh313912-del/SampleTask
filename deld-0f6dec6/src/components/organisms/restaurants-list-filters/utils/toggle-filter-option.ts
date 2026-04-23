/**
 * Toggles a filter option in the selected options array.
 * If the option is currently selected, it removes it. Otherwise, it adds it.
 */
export function toggleFilterOption<T>(selectedOptions: readonly T[], option: T): T[] {
  const isCurrentlySelected = selectedOptions.includes(option);

  return isCurrentlySelected ? selectedOptions.filter((item) => item !== option) : [...selectedOptions, option];
}
