"use client";

import { CircleArrowRight, Pencil, PhoneCall, SquareArrowOutUpRight } from "lucide-react";
import { Button } from "@/components/atoms/button/button";
import type { Restaurant, RestaurantLocation } from "@/models/restaurants/restaurant";
import { getDirectionsUrl } from "@/utils/maps/get-directions-url";

type ClientSideContactInfoCardProps = {
  restaurant: Restaurant;
};

// Format website URL for display (remove protocol and trailing slash)
function formatWebsiteDisplay(url: string | undefined): string | null {
  if (!url) return null;
  return url
    .replace(/^https?:\/\/(www\.)?/, "") // Remove protocol and www
    .replace(/\/$/, ""); // Remove trailing slash
}

// Ensure website URL has protocol for href
function formatWebsiteHref(url: string | undefined): string {
  if (!url) return "#";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  return `https://${url}`;
}

// Format full address
function formatAddress(location: RestaurantLocation): string | null {
  if (!location.address) return null;
  const { street, city, state, zipCode } = location.address;
  return `${street} ${city}, ${state} ${zipCode}`;
}

export function ClientSideContactInfoCard({ restaurant }: ClientSideContactInfoCardProps) {
  const { contact, location } = restaurant;

  const hasWebsite = contact?.website;
  const hasPhone = contact?.phone;
  const hasAddress = location?.address;

  return (
    <div className="border-divider flex flex-col rounded border">
      {hasWebsite && (
        <>
          <a
            href={formatWebsiteHref(contact.website)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-row items-center justify-between gap-2 p-4 no-underline transition-colors duration-200 hover:bg-gray-50"
            data-testid="contact-info-link"
          >
            <div className="min-w-0 truncate text-base leading-6 font-bold">
              {formatWebsiteDisplay(contact.website)}
            </div>
            <SquareArrowOutUpRight className="text-foreground h-6 w-6 flex-shrink-0" />
          </a>
          {(hasPhone || hasAddress) && <div className="bg-divider mx-4 h-px" />}
        </>
      )}
      {hasPhone && (
        <>
          <a
            href={`tel:${contact.phone}`}
            className="flex flex-row items-center justify-between gap-2 p-4 no-underline transition-colors duration-200 hover:bg-gray-50"
            data-testid="contact-phone"
          >
            <div className="min-w-0 truncate text-base leading-6 font-semibold">{contact.phone}</div>
            <PhoneCall className="text-foreground h-6 w-6 flex-shrink-0" />
          </a>
          {hasAddress && <div className="bg-divider mx-4 h-px" />}
        </>
      )}
      {hasAddress && (
        <a
          href={getDirectionsUrl(location)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-row items-center justify-between gap-2 p-4 no-underline transition-colors duration-200 hover:bg-gray-50"
          data-testid="contact-directions"
        >
          <div className="flex min-w-0 flex-col">
            <div className="text-base leading-6 font-bold">Get Directions</div>
            <div className="text-secondary-foreground truncate text-base leading-6 font-semibold">
              {formatAddress(location)}
            </div>
          </div>
          <CircleArrowRight className="text-foreground h-6 w-6 flex-shrink-0" />
        </a>
      )}
      <Button variant="outline" size="xl" className="m-4" data-testid="suggest-edit-button">
        <Pencil className="size-6 stroke-2" />
        <span>Suggest an edit</span>
      </Button>
    </div>
  );
}
