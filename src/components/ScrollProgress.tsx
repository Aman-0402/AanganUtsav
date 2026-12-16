import { useReducedMotion, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";

/** Thin gold bar at the very top that fills as the page is scrolled. */
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });
  if (reduce) return null;
  return <m.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-marigold to-gold" />;
}
