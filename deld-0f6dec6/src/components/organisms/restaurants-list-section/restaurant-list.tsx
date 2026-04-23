"use client";
import type { PropsWithChildren } from "react";
import { RestaurantListHeader } from "./restaurant-list-header";
import { SectionRoot } from "./sub-components";

type RestaurantsListSectionProps = PropsWithChildren<{
  title: string;
  sort?: boolean;
  pretitle?: string;
}>;

function RestaurantsListSection(props: RestaurantsListSectionProps) {
  const { children, title, sort, pretitle } = props;

  return (
    <SectionRoot>
      <RestaurantListHeader title={title} sort={sort} pretitle={pretitle} />
      {children}
    </SectionRoot>
  );
}

export { RestaurantsListSection };
