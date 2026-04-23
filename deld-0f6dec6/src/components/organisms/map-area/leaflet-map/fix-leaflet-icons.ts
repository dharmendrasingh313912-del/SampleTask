import mapMarkerImgSrc from "@/assets/map-marker.png";

export async function fixLeafletIcons() {
  const L = await import("leaflet");

  delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: mapMarkerImgSrc.src,
    iconUrl: mapMarkerImgSrc.src,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    // Disable shadow completely to avoid 404 errors.
    shadowUrl: "",
    shadowSize: [0, 0],
    shadowAnchor: [0, 0]
  });
}
