import { useRouter } from "next/navigation";
import type { RelatedSearchTerm } from "./generate-related-searches";

export function useSearchTermClick() {
  const router = useRouter();

  return (searchTerm: RelatedSearchTerm) => {
    const searchParams = new URLSearchParams();

    if (searchTerm.type === "common") {
      if (searchTerm.value === "Hot and New Restaurants") {
        searchParams.set("sort", "newest");
      } else if (searchTerm.value === "Lunch") {
        searchParams.append("features", "goodForLunch");
      } else if (searchTerm.value === "Dinner") {
        searchParams.append("features", "goodForDinner");
      } else if (searchTerm.value === "Sandwiches") {
        searchParams.set("query", "Sandwich");
      } else if (searchTerm.value === "Breakfast") {
        searchParams.append("features", "goodForBreakfast");
      }
    } else if (searchTerm.type === "cusine") {
      searchParams.append("categories", searchTerm.value);
    } else {
      console.warn(`Unrecognized RelatedSearchTerm type: ${searchTerm["type"]}.`);
    }

    // Navigate directly with params in URL to avoid nuqs state reset issue
    router.push(`/?${searchParams.toString()}`);
  };
}
