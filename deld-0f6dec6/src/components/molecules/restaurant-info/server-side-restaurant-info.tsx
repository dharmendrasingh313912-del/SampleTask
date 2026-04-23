import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { ComponentProps } from "react";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { restaurantQueryOptions } from "@/queries/restaurants/details/server-side";
import { ClientSideRestaurantInfo } from "./client-side-restaurant-info";

type ServerSideRestaurantInfoProps = {
  restaurantId: string;
  size?: "base" | "large";
  cuisine?: boolean;
  location?: boolean;
} & Omit<ComponentProps<"div">, "children">;

async function ServerSideRestaurantInfo(props: ServerSideRestaurantInfoProps) {
  const { restaurantId, size, cuisine, location, ...rest } = props;
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(restaurantQueryOptions(restaurantId));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClientSideRestaurantInfo
        restaurantId={restaurantId}
        size={size}
        cuisine={cuisine}
        location={location}
        {...rest}
      />
    </HydrationBoundary>
  );
}

export { ServerSideRestaurantInfo, type ServerSideRestaurantInfoProps };
