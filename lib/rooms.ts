import doublePhoto from "@/public/images/rooms/standard-double.webp";
import familyPhoto from "@/public/images/rooms/family.webp";
import triplePhoto from "@/public/images/rooms/standard-triple.webp";

export const roomPreviews = {
  double: {
    name: "Double Room",
    roomHref: "/rooms/double-room",
    photo: doublePhoto,
  },
  triple: {
    name: "Triple Room",
    roomHref: "/rooms/triple-room",
    photo: triplePhoto,
  },
  family: {
    name: "Family Room",
    roomHref: "/rooms/family-room",
    photo: familyPhoto,
  },
};
