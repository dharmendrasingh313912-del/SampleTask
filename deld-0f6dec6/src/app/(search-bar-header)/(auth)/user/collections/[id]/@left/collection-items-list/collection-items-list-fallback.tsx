import { Divider } from "@/components/atoms/divider/divider";
import { CollectionSortDropdownFallback } from "./collection-sort-dropdown-fallback";
import { RestaurantInfoFallback } from "./restaurant-info/restaurant-info-fallback";

function CollectionItemsListFallback() {
  return (
    <div className="mb-18 flex flex-col px-9" data-testid="collection-items-list-fallback">
      <div className="mb-[6px] flex h-[21px] w-24 items-center">
        <div className="h-[76.19%] w-full animate-pulse rounded bg-gray-200" />
      </div>

      <CollectionSortDropdownFallback />

      <Divider className="mb-3" />

      <ul className="m-0 list-none p-0" data-testid="collection-items-list-skeleton">
        {Array.from({ length: 3 }).map((_, index) => (
          <li key={index}>
            <RestaurantInfoFallback className="py-[18px]" />
            {index < 2 && <Divider />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export { CollectionItemsListFallback };
