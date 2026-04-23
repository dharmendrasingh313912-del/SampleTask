"use client";

import { debounce, useQueryStates } from "nuqs";
import type { ReactNode } from "react";
import { createContext, useContext } from "react";
import { searchParamParsers } from "@/features/restaurants/search-params/client";
import type { DistanceFilterOption } from "@/models/restaurants/distance-filter-option";
import type { FeatureFilterOption } from "@/models/restaurants/feature-filter-option";
import type { PriceRange } from "@/models/restaurants/price-range";
import type { RestaurantSortOption } from "@/models/restaurants/restaurant-sort-option";
import type { RestaurantsSearchParams } from "@/models/restaurants/restaurants-search-params";
import type { SuggestedFilterOption } from "@/models/restaurants/suggested-filter-option";
import { createUnimplementedProxy } from "@/utils/unimplemented-proxy/create-unimplemented-proxy";
import type { CategorySlug } from "../models/restaurants/category-slug";
import { type AppliedFilter, useAppliedFilters } from "./use-applied-filters";

type RestaurantsSearchActions = {
  setPage: (value: number) => Promise<URLSearchParams>;
  setQuery: (value: string | null) => Promise<URLSearchParams>;
  setLocation: (value: string | null) => Promise<URLSearchParams>;
  setSort: (value: RestaurantSortOption) => Promise<URLSearchParams>;
  setPrice: (value: PriceRange | null) => Promise<URLSearchParams>;
  setSuggested: (value: SuggestedFilterOption[]) => Promise<URLSearchParams>;
  setCategories: (value: CategorySlug[]) => Promise<URLSearchParams>;
  setFeatures: (value: FeatureFilterOption[]) => Promise<URLSearchParams>;
  setOpenNow: (value: boolean) => Promise<URLSearchParams>;
  setDistance: (value: DistanceFilterOption | null) => Promise<URLSearchParams>;
  clearSearch: () => Promise<URLSearchParams>;
  clearFilters: () => Promise<URLSearchParams>;
};

type RestaurantsSearchContextValue = {
  params: RestaurantsSearchParams;
  appliedFilters: AppliedFilter[];
  actions: RestaurantsSearchActions;
};

const RestaurantsSearchContext = createContext<RestaurantsSearchContextValue>(
  createUnimplementedProxy("RestaurantsSearchContext must be used within RestaurantsSearchProvider")
);

type RestaurantsSearchProviderProps = {
  children: ReactNode;
};

function RestaurantsSearchProvider(props: RestaurantsSearchProviderProps) {
  const { children } = props;

  const [searchParams, setSearchParams] = useQueryStates(searchParamParsers, {
    history: "push",
    shallow: false,
    limitUrlUpdates: debounce(50)
  });

  const setPage = (value: number) => {
    return setSearchParams({ page: value });
  };

  const setQuery = (value: string | null) => {
    return setSearchParams({ query: value });
  };

  const setLocation = (value: string | null) => {
    return setSearchParams({ location: value });
  };

  const setSort = (value: RestaurantSortOption) => {
    return setSearchParams({ sort: value, page: 1 });
  };

  const setPrice = (value: PriceRange | null) => {
    return setSearchParams({ price: value, page: 1 });
  };

  const setSuggested = (value: SuggestedFilterOption[]) => {
    return setSearchParams({ suggested: value, page: 1 });
  };

  const setCategories = (value: CategorySlug[]) => {
    return setSearchParams({ categories: value, page: 1 });
  };

  const setFeatures = (value: FeatureFilterOption[]) => {
    return setSearchParams({ features: value, page: 1 });
  };

  const setOpenNow = (value: boolean) => {
    return setSearchParams({ openNow: value, page: 1 });
  };

  const setDistance = (value: DistanceFilterOption | null) => {
    return setSearchParams({ distance: value, page: 1 });
  };

  const clearSearch = () => {
    return setSearchParams({ query: null, location: null });
  };

  const clearFilters = () => {
    return setSearchParams({
      price: null,
      suggested: [],
      categories: [],
      features: [],
      openNow: false,
      distance: null,
      page: 1
    });
  };

  const params: RestaurantsSearchParams = {
    page: searchParams.page,
    query: searchParams.query,
    location: searchParams.location,
    sort: searchParams.sort,
    price: searchParams.price,
    suggested: searchParams.suggested,
    categories: searchParams.categories,
    features: searchParams.features,
    openNow: searchParams.openNow,
    distance: searchParams.distance
  };

  const appliedFilters = useAppliedFilters(params);

  const value: RestaurantsSearchContextValue = {
    params,
    appliedFilters,
    actions: {
      setPage,
      setQuery,
      setLocation,
      setSort,
      setPrice,
      setSuggested,
      setCategories,
      setFeatures,
      setOpenNow,
      setDistance,
      clearSearch,
      clearFilters
    }
  };

  return <RestaurantsSearchContext.Provider value={value}>{children}</RestaurantsSearchContext.Provider>;
}

function useRestaurantsSearch(): RestaurantsSearchContextValue {
  return useContext(RestaurantsSearchContext);
}

export { type AppliedFilter, RestaurantsSearchProvider, useRestaurantsSearch };
