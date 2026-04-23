import debugLib from "debug";
import { sql } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db/setup-db";
import { FEATURE_FILTER_OPTIONS } from "@/features/restaurants/feature-filter-option";
import type { FeatureFilterOption } from "@/models/restaurants/feature-filter-option";

const debug = debugLib("services:restaurants:popular-features");

type PopularFeature = {
  feature: string;
  count: number;
};

async function getPopularFeatures(limit: number = 6): Promise<FeatureFilterOption[]> {
  debug(`Fetching top ${limit} popular features`);

  const result = await db.all<PopularFeature>(sql`
    SELECT json_each.key as feature, COUNT(*) as count
    FROM restaurants, json_each(restaurants.features)
    WHERE json_each.value = 1
    GROUP BY json_each.key
    ORDER BY count DESC
    LIMIT ${limit}
  `);

  // Filter to only valid features.
  const popularFeatures = result
    .map((row) => row.feature)
    .filter((feature): feature is FeatureFilterOption => {
      return feature in FEATURE_FILTER_OPTIONS;
    });

  debug(`Found ${popularFeatures.length} popular features in the database: ${JSON.stringify(popularFeatures)}`);

  return popularFeatures;
}

getPopularFeatures.cached = cache(getPopularFeatures);

export { getPopularFeatures };
