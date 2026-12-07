const CARTO_API_KEY = process.env.NEXT_PUBLIC_CARTO_API_KEY?.trim();

/**
 * Returns the Leaflet tile URL and attribution for CARTO basemaps when
 * NEXT_PUBLIC_CARTO_API_KEY is configured, falling back to OSM otherwise.
 */
export function getMapTileConfig(style: "light_all" | "rastertiles/voyager"): {
  url: string;
  attribution: string;
} {
  if (CARTO_API_KEY) {
    return {
      url: `https://{s}.basemaps.cartocdn.com/${style}/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(CARTO_API_KEY)}`,
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://osm.org/">OSM</a>',
    };
  }

  return {
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://osm.org/">OpenStreetMap</a> contributors',
  };
}
