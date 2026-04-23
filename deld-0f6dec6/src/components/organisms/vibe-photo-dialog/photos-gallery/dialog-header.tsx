"use client";

import { DialogTitle } from "@/components/atoms/dialog/dialog-title";

type DialogHeaderProps = {
  restaurantName: string;
};

function DialogHeader({ restaurantName }: DialogHeaderProps) {
  return (
    <div className="flex flex-row p-8">
      <DialogTitle className="font-secondary text-[28px] leading-9 font-bold">
        Photos and videos for {restaurantName}
      </DialogTitle>
    </div>
  );
}

export { DialogHeader };
