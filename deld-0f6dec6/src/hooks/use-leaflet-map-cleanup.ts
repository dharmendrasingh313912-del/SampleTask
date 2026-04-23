import type { Map } from "leaflet";
import { type RefObject, useEffectEvent } from "react";
import { useEffect, useState } from "react";

function useLeafletMapCleanup(mapInstanceRef: RefObject<Map | null>): string {
  const [containerKey] = useState(() => `map-${Date.now()}-${Math.random()}`);

  const unmountMap = useEffectEvent((): void => {
    if (mapInstanceRef.current) {
      try {
        mapInstanceRef.current.remove();
      } catch {
        // Ignore errors during cleanup
      }
      mapInstanceRef.current = null;
    }
  });

  useEffect(() => {
    return () => unmountMap();
  }, [mapInstanceRef]);

  return containerKey;
}

export { useLeafletMapCleanup };
