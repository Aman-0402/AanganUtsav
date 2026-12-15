const diyas = [190, 320, 480, 640, 770];
const dots = Array.from({ length: 28 }, (_, i) => ({ x: (i * 211) % 960, y: (i * 137) % 520, r: 2 + (i % 3) }));

/** Flat illustration of the 3D scene. Shown while 3D loads, on reduced motion and without WebGL. */
export default function HeroFallback() {
  return (
    <svg viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="glow" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="oklch(40% 0.09 195)" />
          <stop offset="1" stopColor="oklch(16% 0.04 215)" />
        </radialGradient>
        <linearGradient id="gold" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(86% 0.13 85)" />
          <stop offset="1" stopColor="oklch(68% 0.14 70)" />
        </linearGradient>
      </defs>
      <rect width="960" height="560" fill="url(#glow)" />
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="oklch(75% 0.16 65)" opacity="0.55" />)}
      <ellipse cx="480" cy="470" rx="380" ry="62" fill="oklch(34% 0.08 175)" />
      <g stroke="url(#gold)" strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M360 440V270M600 440V270M400 450V290M560 450V290" />
        <path d="M340 270L480 150L620 270Z" fill="oklch(30% 0.07 200)" />
        <path d="M360 300Q480 350 600 300" strokeWidth="6" strokeDasharray="2 12" stroke="oklch(75% 0.16 65)" />
      </g>
      {diyas.map((x) => (
        <g key={x}>
          <circle cx={x} cy="486" r="22" fill="oklch(82% 0.13 85)" opacity="0.18" />
          <ellipse cx={x} cy="492" rx="14" ry="6" fill="oklch(55% 0.12 50)" />
          <path d={`M${x} 470q8 8 0 18q-8-10 0-18`} fill="oklch(86% 0.14 85)" />
        </g>
      ))}
    </svg>
  );
}
