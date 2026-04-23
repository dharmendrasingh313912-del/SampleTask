import type { FeatureFilterOption } from "@/models/restaurants/feature-filter-option";
import { getPopularFeatures } from "@/services/restaurants/get-popular-features";
import { ClientSideFeaturesFilter } from "./client-side";

async function ServerSideFeaturesFilter() {
  const popularFeatures: readonly FeatureFilterOption[] = await getPopularFeatures.cached(6);

  return <ClientSideFeaturesFilter popularFeatures={popularFeatures} />;
}

export { ServerSideFeaturesFilter };
