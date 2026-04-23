"use client";

import { format } from "date-fns";
import { Pencil as PencilIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Input } from "@/components/atoms/input/input";
import type { Collection } from "@/models/collections/collection";
import { useRenameCollectionForm } from "./use-rename-collection-form";
import { useRenameCollectionMutation } from "./use-rename-collection-mutation";

type CollectionHeaderProps = {
  collection: Collection;
};

function CollectionHeader({ collection }: CollectionHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const updatedDate = new Date(collection.updatedAt);
  const formattedDate = format(updatedDate, "MM/dd/yyyy");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useRenameCollectionForm(collection.name);

  const onMutationSuccess = () => {
    setIsEditing(false);
    reset({ name: collection.name });
  };

  const { mutate: renameCollection, isPending } = useRenameCollectionMutation({
    onSuccess: onMutationSuccess
  });

  const onSubmit = handleSubmit((data) => {
    renameCollection({
      collectionId: collection.id,
      name: data.name
    });
  });

  const handleCancel = () => {
    setIsEditing(false);
    reset({ name: collection.name });
  };

  return (
    <div className="mb-[18px] flex flex-col">
      <div className="mb-2 text-sm leading-[18px] font-normal">Last Updated {formattedDate}</div>
      {isEditing ?
        <form onSubmit={onSubmit} className="flex flex-row items-center justify-start gap-1.5">
          <Input {...register("name")} className="flex-1" aria-invalid={!!errors.name} disabled={isPending} autoFocus />
          <Button type="submit" variant="primary" size="md" disabled={isPending}>
            Update Title
          </Button>
          <Button type="button" variant="link" size="md" onClick={handleCancel} disabled={isPending}>
            Cancel
          </Button>
        </form>
      : <div className="flex flex-row items-center justify-start gap-1.5">
          <h1 className="text-[30px] leading-9 font-bold">{collection.name}</h1>
          <PencilIcon className="size-4 cursor-pointer" onClick={() => setIsEditing(true)} />
        </div>
      }
    </div>
  );
}

export { CollectionHeader, type CollectionHeaderProps };
