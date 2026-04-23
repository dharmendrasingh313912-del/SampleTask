import "server-only";
import type { Metadata } from "next";
import { type ReactNode, Suspense } from "react";
import CollectionItemsLayoutFallback from "./layout-fallback";
import { ServerSideCollectionItemsLayout } from "./server-side-layout";

export const metadata: Metadata = {
  title: "Collection - Deld"
};

type CollectionItemsLayoutProps = {
  params: Promise<{ id: string }>;
  left: ReactNode;
  right: ReactNode;
};

async function CollectionItemsLayout(props: CollectionItemsLayoutProps) {
  const { params, left, right } = props;
  return (
    <Suspense fallback={<CollectionItemsLayoutFallback />}>
      <ServerSideCollectionItemsLayout params={params} left={left} right={right} />
    </Suspense>
  );
}

export default CollectionItemsLayout;
