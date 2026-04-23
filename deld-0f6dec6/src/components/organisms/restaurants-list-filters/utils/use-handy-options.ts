import { useMemo } from "react";

const MAX_HANDY_OPTIONS = 6;

type UseHandyOptionsParams<T> = {
  selectedOptions: readonly T[];
  popularOptions: readonly T[];
};

export function useHandyOptions<T>({ selectedOptions, popularOptions }: UseHandyOptionsParams<T>): T[] {
  return useMemo(() => {
    const selectedSet = new Set(selectedOptions);
    const popular = popularOptions.filter((option) => !selectedSet.has(option));
    const combined = [...selectedOptions, ...popular];
    return combined.slice(0, MAX_HANDY_OPTIONS);
  }, [selectedOptions, popularOptions]);
}
