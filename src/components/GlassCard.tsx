import type { PointerEvent, ReactNode } from "react";

type Props = { className?: string; tilt?: boolean; children: ReactNode };

const trackSpot = (e: PointerEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
  e.currentTarget.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
};

export default function GlassCard({ className = "", tilt = true, children }: Props) {
  return (
    <div
      onPointerMove={trackSpot}
      className={`glass card-glow rounded-2xl p-5 sm:p-6 ${tilt ? "tilt" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
