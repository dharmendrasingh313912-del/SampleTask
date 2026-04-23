import "server-only";
import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionsGridFallback } from "./collections-grid/collections-grid-fallback";
import { ServerSideCollectionsGrid } from "./collections-grid/server-side-collections-grid";
import { CollectionsHeader } from "./collections-header";

export const metadata: Metadata = {
  title: "My Collections - Deld"
};

async function CollectionsPage() {
  return (
    <div className="mx-auto flex w-[880px] flex-col p-10 pt-8">
      <CollectionsHeader />
      <Suspense fallback={<CollectionsGridFallback />}>
        <ServerSideCollectionsGrid />
      </Suspense>
    </div>
  );
}

export default CollectionsPage;
