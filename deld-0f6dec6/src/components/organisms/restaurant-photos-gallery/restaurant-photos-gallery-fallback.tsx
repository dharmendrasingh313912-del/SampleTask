function RestaurantPhotosGalleryFallback() {
  return (
    <div className="flex h-[316px] w-full">
      <div className="h-full w-[400px] animate-pulse bg-gray-200" />
      <div className="grid h-full flex-1 grid-cols-2 grid-rows-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-full w-full animate-pulse bg-gray-200" />
        ))}
      </div>
    </div>
  );
}

export { RestaurantPhotosGalleryFallback };
