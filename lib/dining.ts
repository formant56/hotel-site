import restaurantPhoto from "@/public/images/dining/restaurant.webp";
import barPhoto from "@/public/images/dining/bar.webp";
import poolBarPhoto from "@/public/images/hero/3-1770422066866.webp";

// Dining details: https://may-hotel.gr/dining/
// Restaurant: https://may-hotel.gr/wp-content/uploads/2020/12/Restaurant-Buffet-May-Hotel-Rethymno-Crete-36.jpg
// Bar: https://may-hotel.gr/wp-content/uploads/2020/12/Bar-May-Hotel-Rethymno-Crete-29.jpg
// The Pool Bar reuses the site's existing photo of the poolside terrace.
export const diningVenues = [
  {
    id: "restaurant",
    name: "Restaurant",
    description: "Come for breakfast or a buffet dinner of Cretan, Greek, and international dishes. The outdoor terrace has tables for dining in the open air.",
    photo: restaurantPhoto,
    photoAlt: "Fresh fruit and pastries at the restaurant buffet",
  },
  {
    id: "pool-bar",
    name: "Pool Bar",
    description: "Take a break between swims for a light bite, a smoothie, or an ice cream.",
    photo: poolBarPhoto,
    photoAlt: "Poolside tables and seating beneath palm trees",
  },
  {
    id: "bar",
    name: "Bar",
    description: "Enjoy a coffee or a cocktail in the outdoor lounge overlooking the gardens.",
    photo: barPhoto,
    photoAlt: "Bartender straining a cocktail into a glass",
  },
] as const;
