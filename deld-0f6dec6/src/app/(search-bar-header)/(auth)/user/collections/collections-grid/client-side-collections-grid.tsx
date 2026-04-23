"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { CollectionTile } from "@/components/molecules/collection-tile/collection-tile";
import { userCollectionsQueryOptions } from "@/queries/collections/user-collections/client-side";

function ClientSideCollectionsGrid() {
  const { data: collections } = useSuspenseQuery(userCollectionsQueryOptions());

  if (collections.length === 0) {
    return null;
  }

  let latestCollection = collections[0]!;
  for (const collection of collections) {
    if (new Date(collection.updatedAt) > new Date(latestCollection.updatedAt)) {
      latestCollection = collection;
    }
  }

  return (
    <div className="grid w-[800px] grid-cols-3 gap-[30px]" data-testid="collections-grid">
      {collections.map((collection) => (
        <CollectionTile key={collection.id} collection={collection} />
      ))}
    </div>
  );
}

export { ClientSideCollectionsGrid };
