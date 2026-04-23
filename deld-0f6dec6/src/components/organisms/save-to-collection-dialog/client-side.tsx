import { useSuspenseQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import useBoolean from "@/hooks/use-boolean/use-boolean";
import type { Collection } from "@/models/collections/collection";
import { userCollectionsQueryOptions } from "@/queries/collections/user-collections/client-side";
import { cn } from "@/utils/shadcn/cn";
import { Button } from "../../atoms/button/button";
import { DialogContent } from "../../atoms/dialog/dialog-content";
import { DialogTitle } from "../../atoms/dialog/dialog-title";
import { Divider } from "../../atoms/divider/divider";
import { CollectionItem } from "./collection-item/collection-item";

type ClientSideSaveToCollectionDialogProps = {
  restaurantId: string;
  createNewCollection: () => void;
  isOpen: boolean;
};

function ClientSideSaveToCollectionDialog({
  restaurantId,
  createNewCollection,
  isOpen
}: ClientSideSaveToCollectionDialogProps) {
  const { data: collections } = useSuspenseQuery(userCollectionsQueryOptions());
  const [scrollContainer, setScrollContainer] = useState<HTMLDivElement | null>(null);
  const [showTopGradient, topGradientActions] = useBoolean(false);
  const [showBottomGradient, bottomGradientActions] = useBoolean(false);

  // Dialog content mounts via a portal; callback ref ensures we capture the node when it appears.
  const handleScrollContainerRef = useCallback((node: HTMLDivElement | null) => {
    setScrollContainer(node);
  }, []);

  useEffect(() => {
    if (!isOpen || !scrollContainer) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;

      // Show top gradient if scrolled down from top
      topGradientActions.setValue(scrollTop > 0);

      // Show bottom gradient if not scrolled to bottom
      // Adding 1px threshold to account for rounding errors
      bottomGradientActions.setValue(scrollTop + clientHeight < scrollHeight - 1);
    };

    // Initial check
    handleScroll();

    scrollContainer.addEventListener("scroll", handleScroll);
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, [collections, topGradientActions, bottomGradientActions, isOpen, scrollContainer]); // Re-run when collections change or dialog opens

  return (
    <DialogContent
      className="flex w-[760px] flex-col gap-0 p-10 sm:max-w-[calc(100%-2rem)]"
      aria-describedby={undefined}
    >
      <DialogTitle className="font-secondary mb-4 text-[28px] leading-[36px] font-bold">Save to Collection</DialogTitle>
      <div className="relative">
        {/* Top gradient overlay */}
        <div
          className={cn(
            "pointer-events-none absolute top-0 right-0 left-0 z-10 h-8 bg-gradient-to-b from-white to-transparent transition-opacity duration-200",
            showTopGradient ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Scrollable container */}
        <div
          ref={handleScrollContainerRef}
          className="no-scrollbar border-divider flex max-h-[50vh] flex-col gap-0 overflow-y-auto border px-4"
        >
          {collections.map((collection: Collection, index: number) => (
            <div key={collection.id}>
              <CollectionItem collection={collection} restaurantId={restaurantId} />
              {index < collections.length - 1 && <Divider />}
            </div>
          ))}
        </div>

        {/* Bottom gradient overlay */}
        <div
          className={cn(
            "pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-8 bg-gradient-to-t from-white to-transparent transition-opacity duration-200",
            showBottomGradient ? "opacity-100" : "opacity-0"
          )}
        />
      </div>
      <Button variant="outline" size="xl" className="mt-6 self-start font-semibold" onClick={createNewCollection}>
        Save to a New Collection
      </Button>
    </DialogContent>
  );
}

export { ClientSideSaveToCollectionDialog, type ClientSideSaveToCollectionDialogProps };
