import "server-only";
import { createSearchParamsCache, type inferParserType, parseAsInteger } from "nuqs/server";
import { sharedParsers } from "./shared";

export const searchParamParsers = {
  ...sharedParsers,
  page: parseAsInteger.withDefault(1)
} as const;

export type SearchParams = inferParserType<typeof searchParamParsers>;

export const searchParamsCache = createSearchParamsCache(searchParamParsers);
