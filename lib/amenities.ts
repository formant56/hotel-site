import outdoorPool from "@/public/images/hero/1-1770422000726.webp";
import poolBar from "@/public/images/hero/3-1770422066866.webp";
import palmGardens from "@/public/images/property/pool.webp";

// Reuses the existing hotel hero and property photos.
// Facilities: https://mayhotel.reserve-online.net/about and https://may-hotel.gr/dining/
export const amenityHighlights = [
  {
    id: "outdoor-pool",
    name: "Outdoor Pool",
    description: "Swim beneath the palms or spend an afternoon on a sun lounger.",
    photo: outdoorPool,
  },
  {
    id: "pool-bar",
    name: "Pool Bar",
    description: "Take a break for a drink or a light bite beside the pool.",
    photo: poolBar,
  },
  {
    id: "palm-gardens",
    name: "Palm Gardens",
    description: "Stroll through the palm-lined gardens around the hotel.",
    photo: palmGardens,
  },
] as const;
