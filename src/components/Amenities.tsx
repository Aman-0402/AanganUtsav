import { Camera, CarFront, ChefHat, Flower2, Music, ShieldCheck, Snowflake, Zap, type LucideIcon } from "lucide-react";
import { PLACE } from "../site";
import Reveal from "./Reveal";

const ICONS: Record<string, LucideIcon> = { snow: Snowflake, car: CarFront, zap: Zap, flower: Flower2, chef: ChefHat, music: Music, camera: Camera, shield: ShieldCheck };

/** Grid of facilities. Icons pop on hover. */
export default function Amenities() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {PLACE.amenities.map((a, i) => {
        const Icon = ICONS[a.icon] ?? ShieldCheck;
        return (
          <li key={a.title}>
            <Reveal delay={(i % 4) * 0.07} className="h-full">
              <div className="amenity glass h-full rounded-2xl p-5">
                <span className="amenity-icon grid size-14 place-items-center rounded-full border border-gold/50 bg-gold/10 text-gold"><Icon size={26} aria-hidden /></span>
                <h3 className="mt-4 text-lg font-bold">{a.title}</h3>
                <p className="mt-1 text-dim">{a.text}</p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
