function restaurantQueryKey(id: string) {
  return ["restaurants", id] as const;
}

export { restaurantQueryKey };
