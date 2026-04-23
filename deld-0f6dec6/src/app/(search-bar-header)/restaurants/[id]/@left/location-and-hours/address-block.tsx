import { Button } from "@/components/atoms/button/button";
import type { RestaurantLocation } from "@/models/restaurants/restaurant";
import { getDirectionsUrl } from "@/utils/maps/get-directions-url";

type AddressBlockProps = {
  location: RestaurantLocation;
};

function AddressBlock({ location }: AddressBlockProps) {
  const { address } = location;
  const { street, city, state, zipCode, country } = address!;
  const directionsUrl = getDirectionsUrl(location);

  return (
    <div className="flex flex-row justify-between gap-3" data-testid="address-block">
      <div className="flex flex-col text-sm font-bold">
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" data-testid="address-street-link">
          {street}
        </a>
        <span data-testid="address-city-state">
          {city}, {state}
        </span>
        <span data-testid="address-zipcode">{zipCode}</span>
        <span data-testid="address-country">{country}</span>
      </div>

      <Button variant="outline" size="xl" className="text-foreground font-semibold" asChild>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-inherit"
          data-testid="get-directions-button"
        >
          Get directions
        </a>
      </Button>
    </div>
  );
}

export { AddressBlock, type AddressBlockProps };
