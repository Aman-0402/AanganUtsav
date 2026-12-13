import assert from "node:assert/strict";
import { test } from "node:test";
import { fittingVenues, functionEstimate, functionMessage, nextDay, nights, roomMessage } from "../src/logic.js";

const venues = [{ name: "Lawn", max: 1000, rent: 60000 }, { name: "Hall", max: 400, rent: 35000 }];

test("venues fit the guest count, smallest first", () => {
  assert.deepEqual(fittingVenues(venues, 300).map((v) => v.name), ["Hall", "Lawn"]);
  assert.deepEqual(fittingVenues(venues, 401).map((v) => v.name), ["Lawn"]);
  assert.deepEqual(fittingVenues(venues, 1001), []);
  assert.deepEqual(fittingVenues(venues, 0), []);
  assert.equal(functionEstimate(venues[1], { price: 350 }, 300), 140000);
});

test("nights and next day cross month ends", () => {
  assert.equal(nights("2026-12-31", "2027-01-02"), 2);
  assert.equal(nights("2026-12-14", "2026-12-14"), 0);
  assert.equal(nights("", "2026-12-14"), 0);
  assert.equal(nextDay("2026-12-31"), "2027-01-01");
});

test("messages carry the details", () => {
  const f = functionMessage("A", { name: " Ravi ", event: "Wedding", date: "2027-02-05", guests: 500, venue: "Lawn", plate: "Veg plate", total: 235000 });
  assert.match(f, /Name: Ravi\n.*Wedding\nDate: 05-02-2027\nGuests: 500/s);
  assert.match(f, /Rs 2,35,000/);
  const r = roomMessage("A", { name: "Ravi", room: "Deluxe room", rooms: 2, checkIn: "2027-02-05", checkOut: "2027-02-07", total: 7200 });
  assert.match(r, /2 x Deluxe room\nCheck in: 05-02-2027\nCheck out: 07-02-2027/);
});
