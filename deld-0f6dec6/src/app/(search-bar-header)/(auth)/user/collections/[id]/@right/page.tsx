import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { collectionRestaurantsQueryOptions } from "@/queries/collections/collection-restaurants/server-side";
import { ClientSideCollectionMap } from "./client-side";

type RightPageProps = {
  params: Promise<{ id: string }>;
};

async function RightPage({ params }: RightPageProps) {
  const { id } = await params;
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(collectionRestaurantsQueryOptions({ collectionId: id }));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideCollectionMap collectionId={id} />
    </HydrationBoundary>
  );
}

export default RightPage;
