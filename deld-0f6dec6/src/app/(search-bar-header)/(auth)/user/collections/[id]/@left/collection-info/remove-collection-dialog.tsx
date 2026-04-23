"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Button } from "@/components/atoms/button/button";
import { DialogClose } from "@/components/atoms/dialog/dialog-close";
import { DialogContent } from "@/components/atoms/dialog/dialog-content";
import { DialogTitle } from "@/components/atoms/dialog/dialog-title";
import { Divider } from "@/components/atoms/divider/divider";
import { removeCollectionMutationOptions } from "@/mutations/collections/remove-collection-mutation-options";
import { collectionRestaurantsQueryKey } from "@/queries/collections/collection-restaurants/query-key";
import { userCollectionsQueryKey } from "@/queries/collections/user-collections/query-key";

type RemoveCollectionDialogProps = {
  collectionId: string;
  onClose: () => void;
};

function RemoveCollectionDialog({ collectionId, onClose }: RemoveCollectionDialogProps) {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    ...removeCollectionMutationOptions(),
    onSuccess() {
      toast.success("Collection removed successfully");
      onClose(); // Close the dialog first
      router.push("/user/collections");
      queryClient.removeQueries({ queryKey: userCollectionsQueryKey() });
      queryClient.removeQueries({ queryKey: collectionRestaurantsQueryKey(collectionId) });
    },
    onError(error) {
      console.error("Failed to remove collection:", error);
      toast.error("Failed to remove collection. Please try again.");
    }
  });

  const handleConfirm = () => {
    mutate({ collectionId });
  };

  return (
    <DialogContent
      className="flex w-[560px] flex-col gap-0 p-10 sm:max-w-[calc(100%-2rem)]"
      aria-describedby={undefined}
    >
      <DialogTitle className="font-secondary mb-2 text-[28px] leading-[36px] font-bold">Remove Collection</DialogTitle>
      <Divider className="mb-6" />
      <p className="mb-12 text-base leading-6">Are you sure you want to remove this collection?</p>
      <div className="flex flex-row gap-2">
        <Button size="xl" data-testid="confirm-remove-collection-button" onClick={handleConfirm} loading={isPending}>
          Yes
        </Button>
        <DialogClose asChild>
          <Button variant="ghost" size="xl" data-testid="cancel-remove-collection-button" disabled={isPending}>
            No
          </Button>
        </DialogClose>
      </div>
    </DialogContent>
  );
}

export { RemoveCollectionDialog, type RemoveCollectionDialogProps };
