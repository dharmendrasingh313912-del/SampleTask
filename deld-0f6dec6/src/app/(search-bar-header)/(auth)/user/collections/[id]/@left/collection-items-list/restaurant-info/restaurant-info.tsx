"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import assert from "assert";
import type { ComponentProps } from "react";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { NewPopulatedCollectionDialog } from "@/components/organisms/new-collection-dialog/new-populated-collection-dialog/new-populated-collection-dialog";
import { ClientSideSaveToCollectionDialog } from "@/components/organisms/save-to-collection-dialog/client-side";
import { restaurantQueryOptions } from "@/queries/restaurants/details/hybrid";
import { cn } from "@/utils/shadcn/cn";
import { RestaurantInfoContent } from "./restaurant-info-content/restaurant-info-content";

type RestaurantInfoProps = ComponentProps<"div"> & {
  restaurantId: string;
};

function RestaurantInfo(props: RestaurantInfoProps) {
  const { restaurantId, className, ...rest } = props;
  const { data: restaurant } = useSuspenseQuery(restaurantQueryOptions(restaurantId));
  assert.ok(restaurant, `Rendering RestaurantInfo for non-existing Restaurant ID:${restaurantId}`);

  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [newCollectionDialogOpen, setNewCollectionDialogOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCreateNewCollection = () => {
    setSaveDialogOpen(false);
    timeoutRef.current = setTimeout(() => {
      setNewCollectionDialogOpen(true);
    }, 200);
  };

  const handleNewCollectionSuccess = () => {
    setNewCollectionDialogOpen(false);
    timeoutRef.current = setTimeout(() => {
      setSaveDialogOpen(true);
    }, 200);
  };

  return (
    <>
      <div className={cn("flex flex-row justify-between gap-3", className)} data-testid="restaurant-info" {...rest}>
        <RestaurantInfoContent restaurant={restaurant} onBookmarkClick={() => setSaveDialogOpen(true)} />
      </div>

      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <ClientSideSaveToCollectionDialog
          restaurantId={restaurantId}
          createNewCollection={handleCreateNewCollection}
          isOpen={saveDialogOpen}
        />
      </Dialog>
      <Dialog open={newCollectionDialogOpen} onOpenChange={setNewCollectionDialogOpen}>
        <NewPopulatedCollectionDialog
          isOpen={newCollectionDialogOpen}
          restaurantId={restaurantId}
          onSuccess={handleNewCollectionSuccess}
        />
      </Dialog>
    </>
  );
}

export { RestaurantInfo, type RestaurantInfoProps };
