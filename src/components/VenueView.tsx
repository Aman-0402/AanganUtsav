import { useEffect, useRef, useState } from "react";
import { Box, Footprints, Minus, Plus } from "lucide-react";
import { arrange, SPACES } from "../logic.js";
import { IMAGES, type ImageKey } from "../assets/images";
import { can3D, wants3D } from "../wants3d";
import type { Planner, View } from "../three/planner";
import type { Options } from "../three/venue";

const VIEWS: { id: View; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "gate", label: "From the gate" },
  { id: "stage", label: "From the stage" },
  { id: "top", label: "Seating plan" },
  { id: "walk", label: "Walk in" },
];
const SETUPS = { wedding: "wedding mandap", reception: "round tables", meeting: "rows facing a screen" };

/** The venue in 3D, arranged for the guest count. Wide screens get it at once; phones ask first, to save data. */
export default function VenueView({ options, venueName }: { options: Options; venueName: string }) {
  const [live, setLive] = useState(wants3D);
  const [able] = useState(() => wants3D() || can3D());
  const [view, setView] = useState<View>("overview");
  const [ready, setReady] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const planner = useRef<Planner | null>(null);
  const layout = arrange(SPACES[options.space], options.setup, options.guests);

  useEffect(() => {
    if (!live) return;
    let over = false;
    const el = host.current!;
    const heard = (e: Event) => setView((e as CustomEvent<View>).detail);
    el.addEventListener("view", heard);
    import("../three/planner")
      .then(({ startPlanner }) => {
        if (over) return;
        planner.current = startPlanner(el);
        setReady(true);
      })
      .catch(() => setLive(false));
    return () => {
      over = true;
      el.removeEventListener("view", heard);
      planner.current?.dispose();
      planner.current = null;
      setReady(false);
    };
  }, [live]);

  // Wait a moment after typing, so each digit does not rebuild the venue.
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => planner.current?.update(options), planner.current ? 180 : 0);
    return () => clearTimeout(timer);
  }, [ready, options.space, options.setup, options.guests, options.theme, options.night]);

  const show = (next: View) => {
    setView(next);
    planner.current?.view(next);
  };

  return (
    <div className="venue-view">
      <div className={`venue-stage ${options.night ? "night" : "day"}`} role="group" aria-label={`3D view of ${venueName}: ${SETUPS[options.setup]} for ${layout.seated} guests`}>
        {live ? <div ref={host} className="venue-canvas" /> : <img className="venue-still" src={IMAGES[options.space as ImageKey]} alt="" width={800} height={600} />}
        <p className="venue-count"><b className="tabular-nums">{layout.seated}</b> seated{layout.per === 8 && <> at <b className="tabular-nums">{layout.cells.length}</b> tables</>}</p>
        {!live && able && (
          <button type="button" className="btn btn-gold venue-open" onClick={() => setLive(true)}><Box size={18} aria-hidden />Open the 3D view</button>
        )}
      </div>
      {live && (
        <div className="venue-bar" role="group" aria-label="Viewpoint">
          {VIEWS.map((v) => (
            <button key={v.id} type="button" className="chip" aria-pressed={view === v.id} onClick={() => show(v.id)}>
              {v.id === "walk" && <Footprints size={16} aria-hidden />}{v.label}
            </button>
          ))}
          <span className="ml-auto flex gap-2">
            <button type="button" className="chip chip-round" aria-label="Zoom out" onClick={() => planner.current?.zoom(-1)}><Minus size={18} aria-hidden /></button>
            <button type="button" className="chip chip-round" aria-label="Zoom in" onClick={() => planner.current?.zoom(1)}><Plus size={18} aria-hidden /></button>
          </span>
        </div>
      )}
      {live && <p className="text-sm text-dim">Drag to look around. A sketch to help you picture it, not an exact plan.</p>}
    </div>
  );
}
