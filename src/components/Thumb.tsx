import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BedDouble, Building2, Trees } from "lucide-react";
import { useQuality } from "../three/useQuality";
import type { Kind } from "../three/ThumbScene";

const ThumbScene = lazy(() => import("../three/ThumbScene"));
const ICON = { lawn: Trees, hall: Building2, room: BedDouble };

/** Small rotating 3D model. Only runs while on screen, falls back to an icon. */
export default function Thumb({ kind }: { kind: Kind }) {
  const q = useQuality();
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: "80px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  const Icon = ICON[kind];
  return (
    <div ref={box} className="grid h-40 place-items-center rounded-xl bg-gradient-to-br from-peacock/60 to-night-2" aria-hidden>
      {q !== "off" && on ? (
        <Suspense fallback={<Icon size={44} className="text-gold" />}><ThumbScene kind={kind} /></Suspense>
      ) : (
        <Icon size={44} className="text-gold" />
      )}
    </div>
  );
}
