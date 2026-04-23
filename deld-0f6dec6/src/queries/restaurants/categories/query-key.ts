function restaurantCategoriesQueryKey(category?: string) {
  return ["restaurants", "categories", category] as const;
}

export { restaurantCategoriesQueryKey };
