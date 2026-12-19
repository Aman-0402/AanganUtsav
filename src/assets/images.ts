import lawn from "./rendered/lawn.webp";
import banquet from "./rendered/banquet.webp";
import meeting from "./rendered/meeting.webp";
import roomStandard from "./rendered/room-standard.webp";
import roomDeluxe from "./rendered/room-deluxe.webp";
import roomSuite from "./rendered/room-suite.webp";
import plateVeg from "./rendered/plate-veg.webp";
import plateNonVeg from "./rendered/plate-nonveg.webp";

// Pictures drawn from the site's own 3D models (src/stills.ts). To use a real photo, import it here and point the key at it.
export const IMAGES = { lawn, banquet, meeting, roomStandard, roomDeluxe, roomSuite, plateVeg, plateNonVeg } as const;
export type ImageKey = keyof typeof IMAGES;
