"use client";

import { motion, useTransform, type MotionValue, useReducedMotion } from "framer-motion";

type HeroHyperRingsProps = {
  mx: MotionValue<number>;
  my: MotionValue<number>;
};

const SIZES = [300, 420, 540, 680] as const;
const BORDERS = [
  "border-teal-400/45",
  "border-cyan-400/35",
  "border-violet-400/40",
  "border-fuchsia-400/30",
] as const;

export function HeroHyperRings({ mx, my }: HeroHyperRingsProps) {
  const reduce = useReducedMotion();
  const rotateX = useTransform(my, [-0.5, 0.5], [18, -18]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-22, 22]);
  const scale = useTransform([mx, my], ([x, y]) => {
    const d = Math.sqrt(Number(x) ** 2 + Number(y) ** 2) * 1.6;
    return Math.min(1.35, 0.88 + d);
  });

  if (reduce) return null;

  return (
    <div
      className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none overflow-hidden"
      aria-hidden
    >
      <motion.div
        className="relative flex h-[min(160vw,980px)] w-[min(160vw,980px)] items-center justify-center will-change-transform"
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }}
      >
        {SIZES.map((size, i) => (
          <motion.div
            key={i}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${BORDERS[i]} shadow-[0_0_80px_rgba(45,212,191,0.18),0_0_120px_rgba(139,92,246,0.1)]`}
            style={{
              width: size,
              height: size,
              opacity: 0.22 - i * 0.035,
              z: -(i + 1) * 55,
            }}
            animate={{ rotateZ: i % 2 === 0 ? [0, 360] : [360, 0] }}
            transition={{
              duration: 38 + i * 14,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
