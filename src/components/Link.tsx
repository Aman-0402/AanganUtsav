import type { ReactNode } from "react";
import { buildHash } from "../router.js";

type Props = { to: string; params?: Record<string, string>; className?: string; children: ReactNode; onClick?: () => void };

export default function Link({ to, params, className, children, onClick }: Props) {
  return <a href={buildHash(to, params)} className={className} onClick={onClick}>{children}</a>;
}
