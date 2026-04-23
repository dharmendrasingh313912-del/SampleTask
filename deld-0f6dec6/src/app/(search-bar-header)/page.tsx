import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { MapAreaFallback } from "@/components/organisms/map-area/map-area-fallback";
import { ServerSideMapArea } from "@/components/organisms/map-area/server-side";
import { RestaurantsListFallback } from "@/components/organisms/restaurants-list/fallback";
import { ServerSideRestaurantsList } from "@/components/organisms/restaurants-list/server-side";
import { RestaurantsListFilters } from "@/components/organisms/restaurants-list-filters/restaurants-list-filters";
import { PageTitleUpdater } from "@/components/utils/page-title-updater";
import { searchParamsCache } from "@/features/restaurants/search-params/server";
import { checkBusinessSession } from "@/services/business-accounts/check-business-session";
import type { Params } from "@/types/next/params";

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const searchParams = await props.searchParams;
  const location = searchParams["location"];

  // Use provided location or default to San Francisco
  const displayLocation =
    location && typeof location === "string" && location.trim().length > 0 ? location : "San Francisco, California";

  return {
    title: `Best Restaurants Near ${displayLocation} - Deld`
  };
}

type PageProps = {
  searchParams: Promise<Params>;
};

export default async function Page(props: PageProps) {
  const businessAccount = await checkBusinessSession();

  if (businessAccount) {
    redirect("/biz/dashboard");
  }

  const searchParams = await searchParamsCache.parse(props.searchParams);

  return (
    <div className="relative flex flex-1 items-stretch">
      <PageTitleUpdater />
      <div className="mx-5 flex 2xl:mx-10">
        <RestaurantsListFilters />

        <Suspense fallback={<RestaurantsListFallback />}>
          <ServerSideRestaurantsList searchParams={searchParams} />
        </Suspense>
      </div>

      <Suspense fallback={<MapAreaFallback />}>
        <ServerSideMapArea />
      </Suspense>
    </div>
  );
}
