import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { userCollectionsQueryOptions } from "@/queries/collections/user-collections/server-side";
import { checkSession } from "@/services/auth/check-session";
import { ClientSideSaveActionButton } from "./client-side";
import { GuestSaveActionButton } from "./guest";

type ServerSideSaveActionButtonProps = {
  restaurantId: string;
};

async function ServerSideSaveActionButton({ restaurantId }: ServerSideSaveActionButtonProps) {
  const queryClient = getQueryClient();
  const currentUser = await checkSession.cached();

  if (!currentUser) {
    return <GuestSaveActionButton />;
  }

  await queryClient.prefetchQuery(userCollectionsQueryOptions({ userId: currentUser.id }));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideSaveActionButton restaurantId={restaurantId} />
    </HydrationBoundary>
  );
}

export { ServerSideSaveActionButton, type ServerSideSaveActionButtonProps };
