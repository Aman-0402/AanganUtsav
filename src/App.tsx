import { useState, type FormEvent } from "react";
import { BedDouble, Image, MapPin, MessageCircle, Phone, Users } from "lucide-react";
import { fittingVenues, functionEstimate, functionMessage, nextDay, nights, roomMessage, rupees, whatsappUrl } from "./logic.js";
import { DEVELOPER, PLACE } from "./site";

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;
const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);
const send = (text: string) => window.open(whatsappUrl(PLACE.phone, text), "_blank", "noopener");
const values = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
};
type Venue = (typeof PLACE.venues)[number];

export default function App() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  const [guests, setGuests] = useState("300");
  const [choice, setChoice] = useState("");
  const [plateName, setPlateName] = useState("Veg plate");
  const count = Math.floor(Number(guests));
  const fits = fittingVenues(PLACE.venues, count) as Venue[];
  // Keep the visitor's hall while it fits, otherwise the smallest one that does.
  const venue = fits.find((v) => v.name === choice) ?? fits[0];
  const plate = PLACE.plates.find((p) => p.name === plateName) ?? PLACE.plates[0];
  const total = venue ? functionEstimate(venue, plate, count) : 0;

  const [roomName, setRoomName] = useState(PLACE.rooms[0].name);
  const [rooms, setRooms] = useState("1");
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(nextDay(today));
  const room = PLACE.rooms.find((r) => r.name === roomName) ?? PLACE.rooms[0];
  const stay = nights(checkIn, checkOut);
  const roomTotal = room.price * stay * Math.max(0, Math.floor(Number(rooms)));

  const choose = (v: Venue) => {
    setChoice(v.name);
    if (!(count >= 1 && count <= v.max)) setGuests(String(v.max));
  };

  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-sm text-white">
        Sample website. Name, address, halls, rooms and prices are placeholders.
      </p>

      <div className="bg-peacock text-white">
        <div className="toran" aria-hidden />
        <header className="wrap flex items-center justify-between gap-3 py-3">
          <a href="#top" className="font-display text-2xl">{PLACE.name}</a>
          <nav className="hidden gap-6 font-semibold md:flex">
            <a href="#halls">Halls</a><a href="#rooms">Rooms</a><a href="#photos">Photos</a><a href="#visit">Visit</a>
          </nav>
          <a className="btn btn-gold" href="#plan">Check a date</a>
        </header>

        <section id="top" className="wrap grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[1fr_27rem]">
          <div>
            <h1 className="font-display text-5xl leading-[1.15] text-balance md:text-7xl">
              Utsav aapka, <span className="text-marigold">aangan hamara</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/90">
              {PLACE.tagline}. See what your function will cost, then ask about the date on WhatsApp.
            </p>
          </div>

          <form id="plan" className="grid scroll-mt-4 grid-cols-2 gap-4 rounded-lg bg-white p-5 text-ink sm:p-6"
            onSubmit={(e) => {
              const v = values(e);
              if (venue) send(functionMessage(PLACE.name, { name: v.name, event: v.event, date: v.date, guests: count, venue: venue.name, plate: plate.name, total }));
            }}>
            <h2 className="col-span-2 font-display text-3xl">Plan your function</h2>
            <label className="label col-span-2">Function
              <select className="field" name="event">{PLACE.events.map((x) => <option key={x}>{x}</option>)}</select>
            </label>
            <label className="label">Date
              <input className="field" name="date" type="date" required min={today} />
            </label>
            <label className="label">Guests
              <input className="field" type="number" inputMode="numeric" required min={1} max={Math.max(...PLACE.venues.map((v) => v.max))} value={guests} onChange={(e) => setGuests(e.target.value)} />
            </label>
            <label className="label">Venue
              <select className="field" value={venue?.name ?? ""} disabled={!venue} onChange={(e) => setChoice(e.target.value)}>
                {fits.map((v) => <option key={v.name}>{v.name}</option>)}
              </select>
            </label>
            <label className="label">Food
              <select className="field" value={plateName} onChange={(e) => setPlateName(e.target.value)}>
                {PLACE.plates.map((p) => <option key={p.name}>{p.name}</option>)}
              </select>
            </label>
            <div className="col-span-2 border-y border-line py-3" aria-live="polite">
              {venue ? (
                <>
                  <p className="flex items-baseline justify-between gap-3"><span className="font-semibold">Estimate</span><span className="font-display text-3xl text-peacock tabular-nums">{rupees(total)}</span></p>
                  <p className="text-sm text-muted">Hall {rupees(venue.rent)}{plate.price > 0 && `, food ${count} x ${rupees(plate.price)}`}. Decoration and taxes not included.</p>
                </>
              ) : (
                <p className="font-semibold">Enter 1 to {Math.max(...PLACE.venues.map((v) => v.max))} guests to see a price.</p>
              )}
            </div>
            <label className="label col-span-2">Your name
              <input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
            </label>
            <button className="btn btn-solid col-span-2" type="submit" disabled={!venue}><MessageCircle size={18} aria-hidden />Ask about this date on WhatsApp</button>
          </form>
        </section>
      </div>

      <main>
        <section id="halls" className="wrap py-12">
          <h2 className="font-display text-4xl">Lawn and halls</h2>
          <ul className="mt-4">
            {PLACE.venues.map((v) => (
              <li key={v.name} className="grid items-center gap-3 border-b border-line py-6 sm:grid-cols-[11rem_1fr_auto]">
                <p className="font-display text-5xl text-peacock tabular-nums">{v.max}<span className="ml-2 inline-flex items-center gap-1 font-sans text-base text-muted"><Users size={16} aria-hidden />guests</span></p>
                <div>
                  <h3 className="text-2xl font-bold">{v.name}</h3>
                  <p className="text-muted">{v.kind}. Rent {rupees(v.rent)} a day.</p>
                </div>
                <a className="btn" href="#plan" onClick={() => choose(v)}>Price {v.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="rooms" className="bg-white py-12">
          <div className="wrap grid items-start gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl">Rooms</h2>
              <ul className="mt-4">
                {PLACE.rooms.map((r) => (
                  <li key={r.name} className="flex items-center gap-4 border-b border-line py-4">
                    <BedDouble className="shrink-0 text-peacock" aria-hidden />
                    <p className="min-w-0 flex-1 text-lg font-bold">{r.name}<span className="block text-sm font-normal text-muted">Sleeps {r.sleeps}</span></p>
                    <p className="text-right font-bold tabular-nums">{rupees(r.price)}<span className="block text-sm font-normal text-muted">a night</span></p>
                  </li>
                ))}
              </ul>
            </div>

            <form className="grid grid-cols-2 gap-4 rounded-lg border border-line p-5 sm:p-6"
              onSubmit={(e) => {
                const v = values(e);
                if (stay) send(roomMessage(PLACE.name, { name: v.name, room: room.name, rooms: Number(rooms), checkIn, checkOut, total: roomTotal }));
              }}>
              <h3 className="col-span-2 font-display text-2xl">Ask for a room</h3>
              <label className="label col-span-2 sm:col-span-1">Room type
                <select className="field" value={roomName} onChange={(e) => setRoomName(e.target.value)}>
                  {PLACE.rooms.map((r) => <option key={r.name}>{r.name}</option>)}
                </select>
              </label>
              <label className="label col-span-2 sm:col-span-1">How many rooms
                <input className="field" type="number" inputMode="numeric" required min={1} max={20} value={rooms} onChange={(e) => setRooms(e.target.value)} />
              </label>
              <label className="label">Check in
                <input className="field" type="date" required min={today} value={checkIn}
                  onChange={(e) => { setCheckIn(e.target.value); if (e.target.value && !nights(e.target.value, checkOut)) setCheckOut(nextDay(e.target.value)); }} />
              </label>
              <label className="label">Check out
                <input className="field" type="date" required min={checkIn ? nextDay(checkIn) : today} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
              </label>
              <p className="col-span-2 font-semibold" aria-live="polite">
                {stay ? `${stay} ${stay === 1 ? "night" : "nights"}: ${rupees(roomTotal)}` : "Pick a check-out date after check-in."}
              </p>
              <label className="label col-span-2">Guest name
                <input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
              </label>
              <button className="btn btn-solid col-span-2" type="submit" disabled={!stay}>Ask for this room</button>
            </form>
          </div>
        </section>

        <section id="photos" className="wrap py-12">
          <h2 className="font-display text-4xl">Photos</h2>
          <p className="mt-1 text-muted">Your own photos go in these spaces.</p>
          <ul className="mt-5 grid gap-3 md:grid-cols-[2fr_1fr] md:grid-rows-2">
            {PLACE.photos.map((label, i) => (
              <li key={label} className={`grid min-h-40 place-content-center justify-items-center gap-2 rounded-lg bg-peacock/10 p-4 text-center font-semibold text-peacock ${i === 0 ? "md:row-span-2 md:min-h-96" : ""}`}>
                <Image aria-hidden />{label}
              </li>
            ))}
          </ul>
        </section>

        <section id="visit" className="bg-marigold py-12">
          <div className="wrap">
            <h2 className="font-display text-4xl">Come and see the venue</h2>
            <p className="mt-2 text-lg">{PLACE.address}</p>
            <a className="btn mt-4 border-ink text-ink" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-24 pt-6 text-sm text-white/80 md:pb-6">
        <div className="wrap flex flex-wrap justify-between gap-3">
          <p>{PLACE.name}. Prices on this site are estimates, confirmed on enquiry.</p>
          <p>
            Website by {DEVELOPER.phone
              ? <a className="font-bold text-marigold underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-bold">{DEVELOPER.name}</span>}
          </p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {PLACE.phone && <a className="btn flex-1" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-solid flex-1" href="#plan">Check a date</a>
      </nav>
    </>
  );
}
