const collectionRestaurantsQueryKey = (collectionId: string) => ["collections", collectionId, "restaurants"] as const;

export { collectionRestaurantsQueryKey };
