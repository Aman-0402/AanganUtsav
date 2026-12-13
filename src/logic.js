export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

export const rupees = (n) => `Rs ${n.toLocaleString("en-IN")}`;

const dmy = (date) => date.split("-").reverse().join("-");

/** Venues that hold this many guests, smallest first. */
export const fittingVenues = (venues, guests) =>
  guests >= 1 ? venues.filter((v) => guests <= v.max).sort((a, b) => a.max - b.max) : [];

export const functionEstimate = (venue, plate, guests) => venue.rent + plate.price * guests;

/** Nights between two yyyy-mm-dd dates, 0 if check-out is not later. */
export const nights = (checkIn, checkOut) =>
  Math.max(0, Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86400000)) || 0;

export const nextDay = (date) => new Date(Date.parse(date) + 86400000).toISOString().slice(0, 10);

export function functionMessage(place, { name, event, date, guests, venue, plate, total }) {
  return [
    `Function enquiry for ${place}`,
    `Name: ${name.trim()}`,
    `Function: ${event}`,
    `Date: ${dmy(date)}`,
    `Guests: ${guests}`,
    `Venue: ${venue}`,
    `Food: ${plate}`,
    `Website estimate: ${rupees(total)}`,
  ].join("\n");
}

export function roomMessage(place, { name, room, rooms, checkIn, checkOut, total }) {
  return [
    `Room enquiry for ${place}`,
    `Name: ${name.trim()}`,
    `Room: ${rooms} x ${room}`,
    `Check in: ${dmy(checkIn)}`,
    `Check out: ${dmy(checkOut)}`,
    `Website estimate: ${rupees(total)}`,
  ].join("\n");
}
