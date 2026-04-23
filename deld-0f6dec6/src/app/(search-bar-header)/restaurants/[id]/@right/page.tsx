import assert from "assert";
import type { CSSProperties } from "react";
import { getQueryClient } from "@/config/tanstack-query/get-query-client";
import { HEADER_HEIGHT } from "@/config/ui/header";
import { searchParamsCache } from "@/features/restaurants/search-params/server";
import { restaurantQueryOptions } from "@/queries/restaurants/details/server-side";
import type { Params } from "@/types/next/params";
import { ClientSideContactInfoCard } from "./client-side-contact-info-card/client-side-contact-info-card";

type RightPanelProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Params>;
};

async function RightPanel(props: RightPanelProps) {
  const { id } = await props.params;
  await searchParamsCache.parse(props.searchParams);

  const queryClient = getQueryClient();
  const restaurant = await queryClient.fetchQuery(restaurantQueryOptions(id));
  assert.ok(restaurant, `Restaurant with ID: ${id} not found`);

  return (
    <section
      style={{ "--header-height": `${HEADER_HEIGHT}px` } as CSSProperties}
      className="sticky top-[calc(var(--header-height)+1.5rem)] w-[calc(100%/3)]"
      data-testid="restaurant-right-panel"
    >
      <ClientSideContactInfoCard restaurant={restaurant} />
    </section>
  );
}

export default RightPanel;
