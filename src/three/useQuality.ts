import { useEffect, useState } from "react";

export type Quality = "full" | "lite" | "off";

function detect(): Quality {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "off";
  // Phones and tablets get the light flat hero: 3D costs them seconds of blocked main thread.
  // Checked first, so they do not even open a 3D context.
  if (!window.matchMedia("(pointer: fine)").matches || window.innerWidth < 1024) return "off";
  try {
    const gl = (document.createElement("canvas").getContext("webgl2") || document.createElement("canvas").getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return "off";
    // Software rendering (no real GPU) is too slow for the 3D scene, so use the flat hero.
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) return "off";
  } catch {
    return "off";
  }
  return "full";
}

/** "off" until the browser is checked, so the SVG fallback shows first and the 3D loads after. */
export function useQuality() {
  const [q, setQ] = useState<Quality>("off");
  useEffect(() => setQ(detect()), []);
  return q;
}
