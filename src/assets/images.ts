import lawn from "./photos/lawn.jpg";
import banquet from "./photos/banquet.jpg";
import meeting from "./photos/meeting.jpg";
import roomStandard from "./photos/room-standard.jpg";
import roomDeluxe from "./photos/room-deluxe.jpg";
import roomSuite from "./photos/room-suite.jpg";
import plateVeg from "./photos/plate-veg.jpg";
import plateNonVeg from "./photos/plate-nonveg.jpg";

// Venue, room and plate pictures. Room and plate entries use uploaded photos; rendered stills remain in src/assets/rendered/.
export const IMAGES = { lawn, banquet, meeting, roomStandard, roomDeluxe, roomSuite, plateVeg, plateNonVeg } as const;
export type ImageKey = keyof typeof IMAGES;
