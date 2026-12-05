export const SITE_URL = "https://www.lafabric.ca";
export const WORKSHOP_ADDRESS = {
  streetAddress: "1670, route 117",
  addressLocality: "Val-David",
  addressRegion: "QC",
  postalCode: "J0T 2N0",
  addressCountry: "CA",
} as const;

const { streetAddress, addressLocality, addressRegion, postalCode } = WORKSHOP_ADDRESS;
export const WORKSHOP_CITY_LINE = `${addressLocality}, ${addressRegion} ${postalCode}`;
export const WORKSHOP_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${streetAddress}, ${WORKSHOP_CITY_LINE}, Canada`,
)}`;

export const SITE_NAME = "La Fab'ric 1996";
