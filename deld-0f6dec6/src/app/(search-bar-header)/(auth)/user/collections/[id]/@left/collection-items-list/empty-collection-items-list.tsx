import Link from "next/link";
import { Button } from "@/components/atoms/button/button";

function EmptyCollectionItemsList() {
  return (
    <div
      className="flex w-full flex-1 flex-col items-center justify-center p-9"
      data-testid="no-collection-items-fallback"
    >
      <div className="mb-13 flex flex-col items-center gap-4">
        <p className="text-lg font-semibold">This collection is empty</p>
        <Button asChild>
          <Link href="/" className="text-inherit hover:no-underline">
            Browse Restaurants
          </Link>
        </Button>
      </div>
    </div>
  );
}

export { EmptyCollectionItemsList };
