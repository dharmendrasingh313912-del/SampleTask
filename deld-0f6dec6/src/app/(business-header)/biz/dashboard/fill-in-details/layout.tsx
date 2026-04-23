import type { ReactNode } from "react";
import { FillInDetailsNavigation } from "@/components/organisms/fill-in-details-navigation/fill-in-details-navigation";

type FillInDetailsLayoutProps = {
  children: ReactNode;
};

function FillInDetailsLayout(props: FillInDetailsLayoutProps) {
  const { children } = props;

  return (
    <div className="grid min-h-[calc(100vh-80px)] grid-cols-5">
      <div className="col-span-1">
        <FillInDetailsNavigation />
      </div>
      <div className="col-span-3">{children}</div>
      <div className="col-span-1" />
    </div>
  );
}

export default FillInDetailsLayout;
