"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export function PageTitleUpdater() {
  const searchParams = useSearchParams();
  const location = searchParams.get("location");

  useEffect(() => {
    // Use provided location or default to San Francisco
    const displayLocation = location && location.trim().length > 0 ? location : "San Francisco, California";

    document.title = `Best Restaurants Near ${displayLocation} - Deld`;
  }, [location]);

  return null;
}
