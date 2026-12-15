import type { ReactNode } from "react";

type Props = { className?: string; tilt?: boolean; children: ReactNode };

export default function GlassCard({ className = "", tilt = true, children }: Props) {
  return <div className={`glass rounded-2xl p-5 sm:p-6 ${tilt ? "tilt" : ""} ${className}`}>{children}</div>;
}
