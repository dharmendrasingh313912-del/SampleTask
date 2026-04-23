"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import assert from "assert";
import { SquareAsterisk as SquareAsteriskIcon } from "lucide-react";
import NextLink from "next/link";
import { useState } from "react";
import avatarFallbackImage from "@/assets/avatar-fallback.png";
import { Avatar } from "@/components/atoms/avatar/avatar";
import { AvatarImage } from "@/components/atoms/avatar/avatar-image";
import { Button } from "@/components/atoms/button/button";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { useUser } from "@/contexts/user-context";
import { DEFAULT_COLLECTION_NAME } from "@/features/collections/constants";
import { collectionQueryOptions } from "@/queries/collections/collection/client-side";
import { CollectionHeader } from "./collection-header/collection-header";
import { RemoveCollectionDialog } from "./remove-collection-dialog";

type CollectionInfoProps = {
  collectionId: string;
};

function CollectionInfo(props: CollectionInfoProps) {
  const { collectionId } = props;
  const [dialogOpen, setDialogOpen] = useState(false);

  const userContext = useUser();
  assert(userContext.logged, "User must be logged in");

  // Use the collection from cache which will be updated when renamed
  const { data: collection } = useSuspenseQuery(collectionQueryOptions({ collectionId }));
  assert.ok(collection, "Collection data must be present in cache");

  const { user } = userContext;
  const userDisplayName = `${user.firstName} ${user.lastName.charAt(0)}.`;

  return (
    <div className="m-9 flex flex-col" data-testid="collection-info">
      <CollectionHeader collection={collection} />

      <div className="flex flex-row justify-between gap-2">
        <div className="flex flex-row items-center gap-2">
          <Avatar className="size-[30px]">
            <AvatarImage src={user.avatar || avatarFallbackImage.src} alt={userDisplayName} />
          </Avatar>

          <div className="flex flex-col">
            <NextLink
              href="/user/collections"
              className="text-link text-sm leading-[18px] font-bold hover:underline"
              data-testid="collection-owner-link"
            >
              {userDisplayName}
            </NextLink>

            <div className="text-secondary-foreground flex flex-row items-center gap-1">
              <SquareAsteriskIcon className="size-4" />
              <span className="text-sm font-semibold">{user.reviewCount}</span>
            </div>
          </div>
        </div>

        {collection.name !== DEFAULT_COLLECTION_NAME && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button
                variant="link"
                className="text-link leading-4.5 text-sky-800"
                data-testid="remove-collection-button"
              >
                Remove Collection
              </Button>
            </DialogTrigger>
            <RemoveCollectionDialog collectionId={collection.id} onClose={() => setDialogOpen(false)} />
          </Dialog>
        )}
      </div>
    </div>
  );
}

export { CollectionInfo, type CollectionInfoProps };
