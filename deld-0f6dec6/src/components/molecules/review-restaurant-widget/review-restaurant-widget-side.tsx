import type { ReactNode } from "react";

type ReviewRestaurantWidgetSideProps = {
  children: ReactNode;
};

function ReviewRestaurantWidgetSide({ children }: ReviewRestaurantWidgetSideProps) {
  return <div className="flex-1">{children}</div>;
}

export { ReviewRestaurantWidgetSide, type ReviewRestaurantWidgetSideProps };
