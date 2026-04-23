import "server-only";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import type { Collection } from "@/models/collections/collection";
import { findCollectionById } from "@/services/collections/collections/find-collection-by-id";
import { Container, LeftColumn, RightColumn } from "./sub-components";

type ServerSideCollectionItemsLayoutProps = {
  params: Promise<{ id: string }>;
  left: ReactNode;
  right: ReactNode;
};

async function ServerSideCollectionItemsLayout(props: ServerSideCollectionItemsLayoutProps) {
  const { params, left, right } = props;
  const { id } = await params;
  const collection: Collection | null = await findCollectionById.cached(id);

  if (!collection) {
    notFound();
  }

  return (
    <Container>
      <LeftColumn>{left}</LeftColumn>
      <RightColumn>{right}</RightColumn>
    </Container>
  );
}

export { ServerSideCollectionItemsLayout, type ServerSideCollectionItemsLayoutProps };
