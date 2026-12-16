// Everything to change before showing this demo to a hotel or marriage hall.
export const PLACE = {
  name: "AanganUtsav",
  tagline: "Marriage lawn, banquet hall and rooms in Bokaro Steel City",
  // 10-digit mobile without +91. Empty: WhatsApp asks which contact, Call is hidden.
  phone: "",
  address: "Chas, Bokaro, Jharkhand",
  mapQuery: "Chas, Bokaro",
  events: ["Wedding", "Reception", "Engagement", "Birthday party", "Meeting or conference"],
  // Sample capacities and rents in rupees. `photo` picks the picture in src/assets/images.ts.
  venues: [
    { name: "Aangan Lawn", photo: "lawn", kind: "Open lawn with stage and parking", max: 1000, rent: 60000 },
    { name: "Utsav Hall", photo: "banquet", kind: "Air-conditioned banquet hall", max: 400, rent: 35000 },
    { name: "Baithak", photo: "meeting", kind: "Small room for meetings and family functions", max: 60, rent: 8000 },
  ],
  // Price per guest.
  plates: [
    { name: "No food", price: 0 },
    { name: "Veg plate", price: 350 },
    { name: "Non-veg plate", price: 500 },
  ],
  // Price per night.
  rooms: [
    { name: "Standard AC room", photo: "roomStandard", sleeps: 2, price: 1200 },
    { name: "Deluxe room", photo: "roomDeluxe", sleeps: 2, price: 1800 },
    { name: "Family suite", photo: "roomSuite", sleeps: 4, price: 2800 },
  ],
  menu: [
    { plate: "Veg plate", photo: "plateVeg", dishes: [{ name: "Paneer main", photo: "paneer" }, { name: "Dal", photo: "dal" }, { name: "Seasonal vegetable", photo: "vegetable" }, { name: "Rice and roti", photo: "riceRoti" }, { name: "Salad and papad", photo: "salad" }, { name: "One sweet", photo: "sweet" }] },
    { plate: "Non-veg plate", photo: "plateNonVeg", dishes: [{ name: "Chicken curry", photo: "chicken" }, { name: "Dal", photo: "dal" }, { name: "Paneer main", photo: "paneer" }, { name: "Rice and roti", photo: "riceRoti" }, { name: "Salad and papad", photo: "salad" }, { name: "One sweet", photo: "sweet" }] },
  ],
  steps: [
    { title: "Check a date", text: "Pick your function, guests and food on the Plan page to see an estimate." },
    { title: "Send an enquiry", text: "One tap opens WhatsApp with your details filled in." },
    { title: "Visit and confirm", text: "Come and see the venue. Dates and prices are final only after you talk to us." },
  ],
  faq: [
    { q: "Is the website price final?", a: "No. It is an estimate. Decoration, taxes and extras are confirmed when you enquire." },
    { q: "Can I book online?", a: "No. Send an enquiry on WhatsApp and we confirm the date with you." },
    { q: "Can I visit before booking?", a: "Yes. Message us and choose a time to see the lawn and hall." },
    { q: "Do rooms come with function bookings?", a: "Rooms are booked separately. Ask on the Rooms page." },
  ],
};

// "Website by" line. Fill in your own name and number.
export const DEVELOPER = { name: "Your web developer", phone: "" };
