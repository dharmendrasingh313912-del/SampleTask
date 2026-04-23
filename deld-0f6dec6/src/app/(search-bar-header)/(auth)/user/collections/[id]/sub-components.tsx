import type { PropsWithChildren } from "react";

function Container({ children }: PropsWithChildren) {
  return <div className="flex flex-row">{children}</div>;
}

function LeftColumn({ children }: PropsWithChildren) {
  return <div className="flex w-[720px] flex-col">{children}</div>;
}

function LeftColumnContent({ children }: PropsWithChildren) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}

function RightColumn({ children }: PropsWithChildren) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}

export { Container, LeftColumn, LeftColumnContent, RightColumn };
