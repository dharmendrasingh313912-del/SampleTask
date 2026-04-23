import { Divider } from "@/components/atoms/divider/divider";
import { HEADER_HEIGHT } from "@/config/ui/header";
import { ServerSideCategoryFilter } from "./category-filter/server-side";
import { DistanceFilter } from "./distance-filter/distance-filter";
import { ServerSideFeaturesFilter } from "./features-filter/server-side";
import { FiltersHeadline } from "./filters-headline";
import { PriceFilter } from "./price-filter/price-filter";
import { SuggestedFilter } from "./suggested-filter/suggested-filter";

const FILTERS_HEADLINE_HEIGHT = 24;
const TOP_SPACING = 8 * 4;
const MARGIN_TOP = 8 * 4;

export function RestaurantsListFilters() {
  return (
    <aside
      style={{ top: `${HEADER_HEIGHT + TOP_SPACING - FILTERS_HEADLINE_HEIGHT - MARGIN_TOP}px` }}
      className="sticky my-4 mr-5 flex w-[208px] flex-col gap-4 self-start 2xl:my-8 2xl:mr-10"
    >
      <FiltersHeadline />

      <PriceFilter />
      <Divider />

      <SuggestedFilter />
      <Divider />

      <ServerSideCategoryFilter />
      <Divider />

      <ServerSideFeaturesFilter />
      <Divider />

      <DistanceFilter />
    </aside>
  );
}
