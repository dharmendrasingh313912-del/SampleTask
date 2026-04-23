import type { RestaurantLocation } from "@/models/restaurants/restaurant";

/**
 * Generates a Google Maps directions URL for a given location.
 * @param location - The restaurant location object containing address and/or coordinates.
 * @returns A Google Maps directions URL string.
 */
export function getDirectionsUrl(location: RestaurantLocation): string {
  // Try to use address if available
  if (location.address) {
    const { street, city, state, zipCode } = location.address;
    const fullAddress = `${street} ${city}, ${state} ${zipCode}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
  }

  // Fallback to coordinates if address is not available
  return `https://www.google.com/maps/dir/?api=1&destination=${location.coordinates.lat},${location.coordinates.lng}`;
}
