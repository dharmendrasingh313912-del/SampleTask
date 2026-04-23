import { Button } from "../../atoms/button/button";
import { DialogContent } from "../../atoms/dialog/dialog-content";
import { DialogTitle } from "../../atoms/dialog/dialog-title";
import { Divider } from "../../atoms/divider/divider";
import { CollectionItemFallback } from "./collection-item/collection-item-fallback";

function SaveToCollectionDialogFallback() {
  return (
    <DialogContent
      className="flex w-[760px] flex-col gap-0 p-10 sm:max-w-[calc(100%-2rem)]"
      aria-describedby={undefined}
    >
      <DialogTitle className="font-secondary mb-4 text-[28px] leading-[36px] font-bold">Save to Collection</DialogTitle>
      <div className="border-divider mb-6 flex flex-col gap-0 border px-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index}>
            <CollectionItemFallback />
            {index < 2 && <Divider />}
          </div>
        ))}
      </div>
      <Button variant="outline" size="xl" className="self-start font-semibold" disabled>
        Save to a New Collection
      </Button>
    </DialogContent>
  );
}

export { SaveToCollectionDialogFallback };
