import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { PLACE } from "../site";
import { fittingVenues, functionEstimate, functionMessage, rupees } from "../logic.js";
import { useRoute } from "../useRoute";
import { send, values } from "../components/whatsapp";
import PageHero from "../components/PageHero";
import Section from "../components/Section";

type Venue = (typeof PLACE.venues)[number];
const biggest = Math.max(...PLACE.venues.map((v) => v.max));

export default function Plan() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const { params } = useRoute();
  const wanted = PLACE.venues.find((v) => v.name === params.hall);

  const [guests, setGuests] = useState(String(wanted ? wanted.max : 300));
  const [choice, setChoice] = useState(wanted?.name ?? "");
  const [plateName, setPlateName] = useState("Veg plate");
  const count = Math.floor(Number(guests));
  const fits = fittingVenues(PLACE.venues, count) as Venue[];
  // Keep the visitor's hall while it fits, otherwise the smallest one that does.
  const venue = fits.find((v) => v.name === choice) ?? fits[0];
  const plate = PLACE.plates.find((p) => p.name === plateName) ?? PLACE.plates[0];
  const total = venue ? functionEstimate(venue, plate, count) : 0;

  return (
    <>
    <PageHero eyebrow="Estimate" title={<>Plan your <span className="text-gold">function</span></>} intro="Choose your function, guests and food. The estimate updates as you type. Send it on WhatsApp to ask about your date." />
    <Section>
      <form
        className="grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]"
        onSubmit={(e) => {
          const v = values(e);
          if (venue) send(functionMessage(PLACE.name, { name: v.name, event: v.event, date: v.date, guests: count, venue: venue.name, plate: plate.name, total }));
        }}
      >
        <div className="glass grid grid-cols-2 gap-4 rounded-2xl p-5 sm:p-7">
          <label className="label col-span-2">Function
            <select className="field" name="event">{PLACE.events.map((x) => <option key={x}>{x}</option>)}</select>
          </label>
          <label className="label col-span-2 sm:col-span-1">Date
            <input className="field" name="date" type="date" required min={today} />
          </label>
          <label className="label col-span-2 sm:col-span-1">Guests
            <input className="field" type="number" inputMode="numeric" required min={1} max={biggest} value={guests} onChange={(e) => setGuests(e.target.value)} />
          </label>
          <label className="label col-span-2 sm:col-span-1">Venue
            <select className="field" value={venue?.name ?? ""} disabled={!venue} onChange={(e) => setChoice(e.target.value)}>
              {fits.map((v) => <option key={v.name}>{v.name}</option>)}
            </select>
          </label>
          <label className="label col-span-2 sm:col-span-1">Food
            <select className="field" value={plateName} onChange={(e) => setPlateName(e.target.value)}>
              {PLACE.plates.map((p) => <option key={p.name}>{p.name}</option>)}
            </select>
          </label>
          <label className="label col-span-2">Your name
            <input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
          </label>
        </div>

        <aside className="glass grid border-gold/40 shadow-[0_30px_80px_-30px_oklch(82%_0.13_85/0.45)] gap-4 rounded-2xl p-5 sm:p-7 lg:sticky lg:top-28" aria-live="polite">
          {venue ? (
            <>
              <p className="text-dim">Estimate</p>
              <p className="font-display text-6xl text-gold tabular-nums">{rupees(total)}</p>
              <p className="text-dim">
                {venue.name} {rupees(venue.rent)}{plate.price > 0 && `, food ${count} x ${rupees(plate.price)}`}. Decoration and taxes not included.
              </p>
            </>
          ) : (
            <p className="text-lg font-semibold">Enter 1 to {biggest} guests to see a price.</p>
          )}
          <button className="btn btn-solid" type="submit" disabled={!venue}><MessageCircle size={18} aria-hidden />Ask about this date on WhatsApp</button>
          <p className="text-sm text-dim">No payment is taken here. We confirm the date and price with you on WhatsApp.</p>
        </aside>
      </form>
    </Section>
    </>
  );
}
