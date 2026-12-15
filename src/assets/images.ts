import lawn from "./placeholders/lawn.svg";
import banquet from "./placeholders/banquet.svg";
import meeting from "./placeholders/meeting.svg";
import roomStandard from "./placeholders/room-standard.svg";
import roomDeluxe from "./placeholders/room-deluxe.svg";
import roomSuite from "./placeholders/room-suite.svg";

// Placeholder illustrations. To use a real photo, import it here and point the key at it.
export const IMAGES = { lawn, banquet, meeting, roomStandard, roomDeluxe, roomSuite } as const;
export type ImageKey = keyof typeof IMAGES;
