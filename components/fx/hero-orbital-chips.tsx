"use client";

import { motion, useReducedMotion } from "framer-motion";

const CHIPS = [
  "Manifest V3",
  "Zero telemetry",
  "6 engines",
  "Gemini JSON",
  "100% local",
] as const;

export function HeroOrbitalChips() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="mt-14 flex max-w-xl flex-wrap gap-3 lg:gap-4">
      {CHIPS.map((label, i) => (
        <motion.span
          key={label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.1 + i * 0.06,
            duration: 0.45,
            ease: "easeOut",
          }}
          whileHover={{
            scale: 1.06,
            borderColor: "rgba(82, 82, 91, 1)",
            transition: { duration: 0.2 },
          }}
          className="inline-flex cursor-default rounded-lg border border-zinc-700/90 bg-zinc-900/85 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-300 shadow-lg backdrop-blur-md"
        >
          {label}
        </motion.span>
      ))}
    </div>
  );
}
