import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

/** Headline that rises in word by word. Plain text for reduced motion. */
export default function Words({ text, className = "", start = 0 }: { text: string; className?: string; start?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className}>
      {text.split(" ").map((w, i, all) => (
        <span key={i}>
        <span className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
          <m.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: start + i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}>
            {w}
          </m.span>
        </span>
        {i < all.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
