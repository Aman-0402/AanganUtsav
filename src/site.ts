// Everything to change before showing this demo to a hotel or marriage hall.
export const PLACE = {
  name: "AanganUtsav",
  tagline: "Marriage lawn, banquet hall and rooms in Bokaro Steel City",
  // 10-digit mobile without +91. Empty: WhatsApp asks which contact, Call is hidden.
  phone: "",
  address: "Chas, Bokaro, Jharkhand (sample address)",
  mapQuery: "Chas, Bokaro",
  events: ["Wedding", "Reception", "Engagement", "Birthday party", "Meeting or conference"],
  // Sample capacities and rents in rupees.
  venues: [
    { name: "Aangan Lawn", kind: "Open lawn with stage and parking", max: 1000, rent: 60000 },
    { name: "Utsav Hall", kind: "Air-conditioned banquet hall", max: 400, rent: 35000 },
    { name: "Baithak", kind: "Small room for meetings and family functions", max: 60, rent: 8000 },
  ],
  // Price per guest.
  plates: [
    { name: "No food", price: 0 },
    { name: "Veg plate", price: 350 },
    { name: "Non-veg plate", price: 500 },
  ],
  // Price per night.
  rooms: [
    { name: "Standard AC room", sleeps: 2, price: 1200 },
    { name: "Deluxe room", sleeps: 2, price: 1800 },
    { name: "Family suite", sleeps: 4, price: 2800 },
  ],
  photos: ["Marriage lawn at night", "Banquet hall", "Deluxe room"],
};

// "Website by" line. Fill in your own name and number.
export const DEVELOPER = { name: "Your web developer", phone: "" };
