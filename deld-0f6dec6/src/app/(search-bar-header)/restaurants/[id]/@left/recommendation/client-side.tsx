import NextLink from "next/link";
import { Button } from "@/components/atoms/button/button";

type ClientSideRecommendBusinessProps = {
  restaurantId: string;
  reviewId: string | null;
};

function ClientSideRecommendBusiness(props: ClientSideRecommendBusinessProps) {
  const { restaurantId, reviewId } = props;
  const hasReview = reviewId !== null;
  const buttonHref = hasReview ? `/editreview/${reviewId}` : `/addreview/${restaurantId}`;

  return (
    <div className="my-4 flex flex-row items-center gap-6" data-testid="recommend-business-section">
      <h4 className="font-secondary text-base font-bold">Do you recommend this business?</h4>
      <div className="flex flex-row gap-3 [&_a]:text-inherit [&_a]:no-underline">
        <NextLink href={buttonHref}>
          <Button
            variant="secondary"
            size="xl"
            className="text-foreground bg-gray-200 font-semibold"
            data-testid="recommend-yes-button"
          >
            Yes
          </Button>
        </NextLink>
        <NextLink href={buttonHref}>
          <Button
            variant="secondary"
            size="xl"
            className="text-foreground bg-gray-200 font-semibold"
            data-testid="recommend-no-button"
          >
            No
          </Button>
        </NextLink>
        <NextLink href={buttonHref}>
          <Button
            variant="secondary"
            size="xl"
            className="text-foreground bg-gray-200 font-semibold"
            data-testid="recommend-maybe-button"
          >
            Maybe
          </Button>
        </NextLink>
      </div>
    </div>
  );
}

export { ClientSideRecommendBusiness };
