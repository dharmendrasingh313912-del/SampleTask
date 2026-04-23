"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/button/button";
import { Dialog } from "@/components/atoms/dialog/dialog";
import { DialogTrigger } from "@/components/atoms/dialog/dialog-trigger";
import { NewEmptyCollectionDialog } from "@/components/organisms/new-collection-dialog/new-empty-collection-dialog/new-empty-collection-dialog";

function CollectionsHeader() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="mb-8 flex items-center justify-between">
      <h1 id="collections-heading" className="font-secondary text-[28px] font-bold">
        Collections
      </h1>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogTrigger asChild>
          <Button variant="primary" data-testid="create-collection-button">
            Create Collection
          </Button>
        </DialogTrigger>
        <NewEmptyCollectionDialog isOpen={dialogOpen} onSuccess={() => setDialogOpen(false)} />
      </Dialog>
    </div>
  );
}

export { CollectionsHeader };
