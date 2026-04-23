import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import assert from "assert";
import { Suspense } from "react";
import { RestaurantPhotosGalleryFallback } from "@/components/organisms/restaurant-photos-gallery/restaurant-photos-gallery-fallback";
import { ServerSideRestaurantPhotosGallery } from "@/components/organisms/restaurant-photos-gallery/server-side-restaurant-photos-gallery";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { collectionQueryOptions } from "@/queries/collections/collection/server-side";
import { LeftColumnContent } from "../sub-components";
import { CollectionInfo } from "./collection-info/collection-info";
import { EmptyCollectionItemsList } from "./collection-items-list/empty-collection-items-list";
import { ServerSideCollectionItemsList } from "./collection-items-list/server-side-collection-items-list";

type LeftPageProps = {
  params: Promise<{ id: string }>;
};

async function LeftPage({ params }: LeftPageProps) {
  const { id } = await params;

  const queryClient = getQueryClient();
  const collection = await queryClient.fetchQuery(collectionQueryOptions({ collectionId: id }));

  assert.ok(collection, "Collection not found");

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <LeftColumnContent>
        <Suspense fallback={<RestaurantPhotosGalleryFallback />}>
          <ServerSideRestaurantPhotosGallery collectionId={id} />
        </Suspense>

        <CollectionInfo collectionId={id} />

        {collection.itemCount === 0 ?
          <EmptyCollectionItemsList />
        : <ServerSideCollectionItemsList collectionId={id} />}
      </LeftColumnContent>
    </HydrationBoundary>
  );
}

export default LeftPage;
