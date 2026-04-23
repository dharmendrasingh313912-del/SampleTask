"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { Bookmark } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { NewPopulatedCollectionDialog } from "@/components/organisms/new-collection-dialog/new-populated-collection-dialog/new-populated-collection-dialog";
import { ClientSideSaveToCollectionDialog } from "@/components/organisms/save-to-collection-dialog/client-side";
import { userCollectionsQueryOptions } from "@/queries/collections/user-collections/client-side";

type ClientSideSaveActionButtonProps = {
  restaurantId: string;
};

function ClientSideSaveActionButton({ restaurantId }: ClientSideSaveActionButtonProps) {
  const { data: collections } = useSuspenseQuery(userCollectionsQueryOptions());
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [newCollectionDialogOpen, setNewCollectionDialogOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const isSaved = collections.some((collection) => collection.items.some((item) => item.restaurantId === restaurantId));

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
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="xl"
            className={isSaved ? "text-black" : undefined}
            data-testid="restaurant-save-button"
            onClick={() => setSaveDialogOpen(true)}
          >
            <Bookmark className={isSaved ? "size-6 fill-current" : "size-6"} />
            {isSaved ? "Saved" : "Save"}
          </Button>
        </DialogTrigger>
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

export { ClientSideSaveActionButton, type ClientSideSaveActionButtonProps };
