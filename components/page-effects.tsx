"use client";

import { useEffect } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function PageEffects() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: reduce ? 8000 : 140,
    damping: reduce ? 120 : 32,
    mass: reduce ? 0.02 : 0.12,
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--spot-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--spot-y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left pointer-events-none max-md:h-[3px]"
        style={{
          scaleX,
          background: "linear-gradient(90deg, #14b8a6, #0ea5e9, #6366f1, #a855f7, #ec4899)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 z-[12] mix-blend-screen opacity-[0.42] cursor-spotlight-layer hidden md:block"
        aria-hidden
      />
    </>
  );
}
