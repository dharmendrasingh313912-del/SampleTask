"use client";

import { useDebouncedCallback } from "@react-hookz/web";
import { Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useEffectEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/atoms/button/button";
import { Input } from "@/components/atoms/input/input";
import { Separator } from "@/components/atoms/separator/separator";
import { useRestaurantsSearch } from "@/contexts/restaurants-search-context";

type SearchFormValues = {
  query: string;
  location: string;
};

function SearchBar() {
  const { params, actions } = useRestaurantsSearch();
  const pathname = usePathname();
  const router = useRouter();
  const { register, handleSubmit, control } = useForm<SearchFormValues>({
    defaultValues: {
      query: params.query || "",
      location: params.location || ""
    }
  });

  const watchedQuery = useWatch({ control, name: "query" });
  const watchedLocation = useWatch({ control, name: "location" });

  const isHomePage = pathname === "/";

  const onSubmit = (data: SearchFormValues) => {
    if (isHomePage) {
      actions.setQuery(data.query || null);
      actions.setLocation(data.location || null);
    } else {
      const searchParams = new URLSearchParams();
      if (data.query) searchParams.set("query", data.query);
      if (data.location) searchParams.set("location", data.location);
      router.push(`/?${searchParams.toString()}`);
    }
  };

  const debouncedSubmit = useDebouncedCallback(onSubmit, [], 500);

  const onFormValuesChanged = useEffectEvent((search: SearchFormValues) => {
    if (isHomePage) {
      debouncedSubmit(search);
    }
  });

  useEffect(() => {
    onFormValuesChanged({ query: watchedQuery, location: watchedLocation });
  }, [watchedLocation, watchedQuery]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex h-12 w-full items-center overflow-hidden rounded-lg bg-white"
      style={{ boxShadow: "rgba(0, 0, 0, 0.15) 0px 2px 18px 0px" }}
    >
      <Input
        {...register("query")}
        placeholder="Takeout"
        className="text-foreground h-full flex-1 border-0 bg-transparent px-4 text-base leading-5 font-medium shadow-none focus-visible:ring-0 md:text-base"
        data-testid="search-query-input"
      />
      <Separator
        orientation="vertical"
        className="bg-accent data-[orientation=vertical]:h-6 data-[orientation=vertical]:w-[2px]"
      />
      <Input
        {...register("location")}
        placeholder="San Francisco, CA"
        className="text-foreground h-full flex-1 border-0 bg-transparent px-4 text-base leading-5 font-medium shadow-none focus-visible:ring-0 md:text-base"
        data-testid="search-location-input"
      />
      <Button type="submit" size="icon-lg" className="h-12 w-12 rounded-[8px]" data-testid="search-submit-button">
        <Search size={24} className="size-6" />
      </Button>
    </form>
  );
}

export { SearchBar };
