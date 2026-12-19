import { useState } from "react";
import { MessageCircle, Users } from "lucide-react";
import { PLACE } from "../site";
import { nextDay, nights, roomMessage, rupees } from "../logic.js";
import { send, values } from "../components/whatsapp";
import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import PageHero from "../components/PageHero";
import { Check } from "lucide-react";
import CtaBand from "../components/CtaBand";
import PhotoFrame from "../components/PhotoFrame";
import type { ImageKey } from "../assets/images";

export default function Rooms() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const [roomName, setRoomName] = useState(PLACE.rooms[0].name);
  const [rooms, setRooms] = useState("1");
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(nextDay(today));
  const room = PLACE.rooms.find((r) => r.name === roomName) ?? PLACE.rooms[0];
  const stay = nights(checkIn, checkOut);
  const roomTotal = room.price * stay * Math.max(0, Math.floor(Number(rooms)));

  return (
    <>
    <PageHero eyebrow="Stay" title={<>Rooms for <span className="text-gold">your guests</span></>} intro="Comfortable rooms for family and guests staying for the function. Price is per night." />
    <Section>
      <h2 className="sr-only">Room types</h2>
      <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {PLACE.rooms.map((r, i) => (
            <li key={r.name}>
              <Reveal delay={i * 0.08} className="h-full">
                <GlassCard className="flex h-full flex-col gap-3">
                  <div className="group relative overflow-hidden rounded-xl"><PhotoFrame name={r.photo as ImageKey} alt={`${r.name}, sleeps ${r.sleeps}`} className="transition-transform duration-700 group-hover:scale-105" /><span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-sm font-bold text-night">{rupees(r.price)}</span></div>
                  <h3 className="font-display text-2xl">{r.name}</h3>
                  <p className="flex items-center gap-2 text-dim"><Users size={18} className="text-gold" aria-hidden />Sleeps {r.sleeps}</p>
                  <p className="mt-auto text-lg"><b className="font-display text-2xl text-gold tabular-nums">{rupees(r.price)}</b> a night</p>
                  <button type="button" className="btn" onClick={() => setRoomName(r.name)} aria-pressed={roomName === r.name}>
                    {roomName === r.name ? "Selected" : "Choose this room"}
                  </button>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <form
          className="glass grid grid-cols-2 gap-4 rounded-2xl p-5 sm:p-6 lg:sticky lg:top-28"
          onSubmit={(e) => {
            const v = values(e);
            if (stay) send(roomMessage(PLACE.name, { name: v.name, room: room.name, rooms: Number(rooms), checkIn, checkOut, total: roomTotal }));
          }}
        >
          <h3 className="col-span-2 font-display text-3xl text-gold">Ask for a room</h3>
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
          <p className="col-span-2 border-y border-white/15 py-3 text-lg font-semibold" aria-live="polite">
            {stay ? `${stay} ${stay === 1 ? "night" : "nights"}: ${rupees(roomTotal)}` : "Pick a check-out date after check-in."}
          </p>
          <label className="label col-span-2">Guest name
            <input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
          </label>
          <button className="btn btn-solid col-span-2" type="submit" disabled={!stay}><MessageCircle size={18} aria-hidden />Ask for this room on WhatsApp</button>
        </form>
      </div>
    </Section>
    <Section title="In every room" className="bg-gradient-to-b from-transparent via-peacock/20 to-transparent">
      <ul className="flex flex-wrap gap-3">
        {PLACE.roomPerks.map((t, i) => (
          <li key={t}><Reveal delay={i * 0.05}><span className="flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-5 py-3 font-semibold transition-colors hover:bg-gold/15"><Check size={18} className="text-gold" aria-hidden />{t}</span></Reveal></li>
        ))}
      </ul>
    </Section>
    <CtaBand title="Guests arriving?" accent="Reserve rooms early." />
    </>
  );
}
