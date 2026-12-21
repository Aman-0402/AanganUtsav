import { useState } from "react";
import { MessageCircle, Moon, Sun } from "lucide-react";
import { PLACE } from "../site";
import { fittingVenues, functionEstimate, functionMessage, rupees, setupFor } from "../logic.js";
import { useRoute } from "../useRoute";
import { send, values } from "../components/whatsapp";
import { submitFunctionEnquiry } from "../api";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import VenueView from "../components/VenueView";
import { THEMES } from "../themes";
import type { Setup, SpaceId } from "../three/venue";

type Venue = (typeof PLACE.venues)[number];
const biggest = Math.max(...PLACE.venues.map((v) => v.max));
const SETUPS: { id: Setup; label: string }[] = [
  { id: "wedding", label: "Mandap" },
  { id: "reception", label: "Round tables" },
  { id: "meeting", label: "Rows and screen" },
];

export default function Plan() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const { params } = useRoute();
  const wanted = PLACE.venues.find((v) => v.name === params.hall);

  const [guests, setGuests] = useState(String(wanted ? wanted.max : 300));
  const [choice, setChoice] = useState(wanted?.name ?? "");
  const [plateName, setPlateName] = useState("Veg plate");
  const [event, setEvent] = useState(wanted?.photo === "meeting" ? "Meeting or conference" : PLACE.events[0]);
  const [picked, setPicked] = useState<Setup | null>(null);
  const [theme, setTheme] = useState(0);
  const [night, setNight] = useState(true);
  const [savedRef, setSavedRef] = useState("");
  const [saveError, setSaveError] = useState("");
  const count = Math.floor(Number(guests));
  const fits = fittingVenues(PLACE.venues, count) as Venue[];
  // Keep the visitor's hall while it fits, otherwise the smallest one that does.
  const venue = fits.find((v) => v.name === choice) ?? fits[0];
  const plate = PLACE.plates.find((p) => p.name === plateName) ?? PLACE.plates[0];
  const total = venue ? functionEstimate(venue, plate, count) : 0;
  const setup = picked ?? (setupFor(event) as Setup);
  // The view keeps showing the last venue while the guest box is empty or too high.
  const shown = venue ?? wanted ?? PLACE.venues[0];
  const look = `${THEMES[theme].name} decoration, ${SETUPS.find((s) => s.id === setup)!.label.toLowerCase()}`;

  return (
    <>
    <PageHero compact eyebrow="Plan" title={<>See your <span className="text-gold">function first</span></>} intro="Choose the guests, seating and colours and walk through it in 3D. The estimate updates as you go." />
    <Section className="!py-6 md:!py-8">
      <form
        className="planner"
        onSubmit={async (e) => {
          const v = values(e);
          if (!venue) return;
          setSaveError("");
          try {
            const saved = await submitFunctionEnquiry({ name: v.name, event, date: v.date, guests: count, venue: venue.name, plate: plate.name, total, look });
            setSavedRef(saved.id);
          } catch (err) {
            setSaveError(err instanceof Error ? err.message : "Could not save enquiry");
          }
          send(functionMessage(PLACE.name, { name: v.name, event, date: v.date, guests: count, venue: venue.name, plate: plate.name, total, look }));
        }}
      >
        <div className="planner-view">
          <VenueView
            venueName={shown.name}
            options={{ space: shown.photo as SpaceId, setup, guests: Math.min(Math.max(count || 0, 0), shown.max), theme, night }}
            onThemeChange={setTheme}
          />
        </div>

        <div className="glass grid grid-cols-2 content-start gap-4 rounded-2xl p-5 sm:p-6">
          <label className="label col-span-2">Function
            <select className="field" value={event} onChange={(e) => { setEvent(e.target.value); setPicked(null); }}>{PLACE.events.map((x) => <option key={x}>{x}</option>)}</select>
          </label>
          <label className="label col-span-2">Guests
            <input className="field" type="number" inputMode="numeric" required min={1} max={biggest} value={guests} onChange={(e) => setGuests(e.target.value)} />
          </label>
          <input className="guest-range col-span-2" type="range" min={10} max={biggest} step={10} value={Math.min(Math.max(count || 10, 10), biggest)} onChange={(e) => setGuests(e.target.value)} aria-label="Guests, slide to change" />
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
          <div className="col-span-2 grid gap-2" role="group" aria-labelledby="seating">
            <p id="seating" className="text-sm font-semibold text-dim">Seating</p>
            <div className="flex flex-wrap gap-2">
              {SETUPS.map((s) => <button key={s.id} type="button" className="chip" aria-pressed={setup === s.id} onClick={() => setPicked(s.id)}>{s.label}</button>)}
            </div>
          </div>
          <div className="col-span-2 flex flex-wrap items-end justify-between gap-3">
            <div className="grid gap-2" role="group" aria-labelledby="colour">
              <p id="colour" className="text-sm font-semibold text-dim">Decoration: {THEMES[theme].name}</p>
              <div className="flex gap-2">
                {THEMES.map((t, i) => <button key={t.name} type="button" className="swatch" style={{ background: t.css }} aria-label={t.name} aria-pressed={theme === i} onClick={() => setTheme(i)} />)}
              </div>
            </div>
            <button type="button" className="chip" onClick={() => setNight(!night)}>
              {night ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}{night ? "Show by day" : "Show by night"}
            </button>
          </div>
        </div>

        <aside className="planner-send glass border-gold/40 rounded-2xl p-5 sm:p-7">
          <div aria-live="polite">
            {venue ? (
              <>
                <p className="text-dim">Estimate</p>
                <p className="font-display text-5xl text-gold tabular-nums sm:text-6xl">{rupees(total)}</p>
                <p className="text-dim">
                  {venue.name} {rupees(venue.rent)}{plate.price > 0 && `, food ${count} x ${rupees(plate.price)}`}. Decoration and taxes not included.
                </p>
              </>
            ) : (
              <p className="text-lg font-semibold">Enter 1 to {biggest} guests to see a price.</p>
            )}
          </div>
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="label">Date
                <input className="field" name="date" type="date" required min={today} />
              </label>
              <label className="label">Your name
                <input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
              </label>
            </div>
            <button className="btn btn-solid" type="submit" disabled={!venue}><MessageCircle size={18} aria-hidden />Ask about this date on WhatsApp</button>
            {savedRef && <p className="rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-sm font-semibold text-gold" role="status">Enquiry saved! Reference: <span className="tabular-nums">{savedRef}</span></p>}
            {saveError && <p className="text-sm text-marigold" role="alert">{saveError}</p>}
            <p className="text-sm text-dim">No payment is taken here. We confirm the date and price with you on WhatsApp.</p>
          </div>
        </aside>
      </form>
    </Section>
    </>
  );
}
