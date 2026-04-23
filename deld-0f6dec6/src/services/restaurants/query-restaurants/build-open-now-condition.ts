import { type SQL, sql } from "drizzle-orm";
import { restaurantsTable } from "@/db/schema";
import { getCurrentDayName } from "@/utils/opening-hours/format-time";

function buildOpenNowCondition(): SQL | undefined {
  const now = new Date();
  const currentDay = getCurrentDayName();
  const currentTimeMinutes = now.getHours() * 60 + now.getMinutes();

  const openPath = `$.${currentDay}.open`;
  const closePath = `$.${currentDay}.close`;

  return sql`(
    json_extract(${restaurantsTable.hours}, ${openPath}) IS NOT NULL
    AND json_extract(${restaurantsTable.hours}, ${closePath}) IS NOT NULL
    AND (
      CASE
        WHEN CAST(substr(json_extract(${restaurantsTable.hours}, ${closePath}), 1, 2) AS INTEGER) * 60
             + CAST(substr(json_extract(${restaurantsTable.hours}, ${closePath}), 4, 2) AS INTEGER)
             > CAST(substr(json_extract(${restaurantsTable.hours}, ${openPath}), 1, 2) AS INTEGER) * 60
             + CAST(substr(json_extract(${restaurantsTable.hours}, ${openPath}), 4, 2) AS INTEGER)
        THEN (
          ${currentTimeMinutes} >= CAST(substr(json_extract(${restaurantsTable.hours}, ${openPath}), 1, 2) AS INTEGER) * 60
                                  + CAST(substr(json_extract(${restaurantsTable.hours}, ${openPath}), 4, 2) AS INTEGER)
          AND ${currentTimeMinutes} < CAST(substr(json_extract(${restaurantsTable.hours}, ${closePath}), 1, 2) AS INTEGER) * 60
                                    + CAST(substr(json_extract(${restaurantsTable.hours}, ${closePath}), 4, 2) AS INTEGER)
        )
        ELSE (
          ${currentTimeMinutes} >= CAST(substr(json_extract(${restaurantsTable.hours}, ${openPath}), 1, 2) AS INTEGER) * 60
                                  + CAST(substr(json_extract(${restaurantsTable.hours}, ${openPath}), 4, 2) AS INTEGER)
          OR ${currentTimeMinutes} < CAST(substr(json_extract(${restaurantsTable.hours}, ${closePath}), 1, 2) AS INTEGER) * 60
                                    + CAST(substr(json_extract(${restaurantsTable.hours}, ${closePath}), 4, 2) AS INTEGER)
        )
      END
    )
  )`;
}

export { buildOpenNowCondition };
