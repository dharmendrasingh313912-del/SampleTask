import "client-only";
import { type inferParserType, parseAsInteger } from "nuqs";
import { sharedParsers } from "./shared";

export const searchParamParsers = {
  ...sharedParsers,
  page: parseAsInteger.withDefault(1).withOptions({ scroll: true })
};

export type SearchParams = inferParserType<typeof searchParamParsers>;
