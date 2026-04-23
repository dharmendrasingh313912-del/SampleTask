import NextLink from "next/link";
import { Suspense } from "react";
import { Divider } from "@/components/atoms/divider/divider";
import { RestaurantInfoFallback } from "@/components/molecules/restaurant-info/restaurant-info-fallback";
import { ServerSideRestaurantInfo } from "@/components/molecules/restaurant-info/server-side-restaurant-info";
import { ClientSideAddReviewPage } from "./client-side-add-review-page";

type AddReviewPageProps = {
  params: Promise<{ restaurantId: string }>;
};

export default async function AddReviewPage(props: AddReviewPageProps) {
  const { restaurantId } = await props.params;

  return (
    <div className="flex justify-center p-8">
      <div className="flex w-[625px] flex-col gap-6">
        <Suspense fallback={<RestaurantInfoFallback />}>
          <NextLink href={`/restaurants/${restaurantId}`}>
            <ServerSideRestaurantInfo restaurantId={restaurantId} location />
          </NextLink>
        </Suspense>
        <Divider />
        <ClientSideAddReviewPage restaurantId={restaurantId} />
      </div>
    </div>
  );
}
