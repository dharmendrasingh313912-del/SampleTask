import { NextResponse } from "next/server";
import type { RestaurantMapMarker } from "@/models/restaurants/restaurant-map-marker";
import { ApiMiddlewareBuilder } from "@/server/api/api-middleware-builder";
import { errorInterceptor } from "@/server/api/middlewares/error-interceptor";
import { listRestaurantMapMarkers } from "@/services/restaurants/list-restaurant-map-markers";

type ListRestaurantMapMarkersResponse = {
  success: true;
  data: {
    markers: RestaurantMapMarker[];
  };
};

export const GET = new ApiMiddlewareBuilder()
  .apply(errorInterceptor)
  .apply(async (): Promise<NextResponse<ListRestaurantMapMarkersResponse>> => {
    const markers = await listRestaurantMapMarkers();

    const response: ListRestaurantMapMarkersResponse = {
      success: true,
      data: {
        markers
      }
    };

    return NextResponse.json(response);
  })
  .build();
