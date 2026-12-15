import lawn from "./placeholders/lawn.svg";
import banquet from "./placeholders/banquet.svg";
import meeting from "./placeholders/meeting.svg";

// Placeholder illustrations. To use a real photo, import it here and point the key at it.
export const IMAGES = { lawn, banquet, meeting } as const;
export type ImageKey = keyof typeof IMAGES;
