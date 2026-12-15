import { useEffect, useState } from "react";

export type Quality = "full" | "lite" | "off";

function detect(): Quality {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "off";
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return "off";
  } catch {
    return "off";
  }
  const fine = window.matchMedia("(pointer: fine)").matches;
  return fine && window.innerWidth >= 1024 ? "full" : "lite";
}

/** "off" until the browser is checked, so the SVG fallback shows first and the 3D loads after. */
export function useQuality() {
  const [q, setQ] = useState<Quality>("off");
  useEffect(() => setQ(detect()), []);
  return q;
}
