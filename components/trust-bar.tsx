"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GlowBorder } from "@/components/glow-border";
import { TiltCard } from "@/components/tilt-card";
import { snapStart } from "@/lib/section-snap";

const STATS = [
  { value: 6, suffix: "", label: "Detection engines" },
  { value: 0, suffix: "", label: "Backend servers" },
  { value: 100, suffix: "%", label: "Local analysis" },
  { value: 4, suffix: "", label: "LLM platforms" },
  { value: 3, suffix: "", label: "Retry resilience" },
];

function AnimatedNumber({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const fps = 60;
    const steps = (duration / 1000) * fps;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 1000 / fps);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span>
      {value === 0 ? "0" : display}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className={`border-y border-zinc-800 bg-zinc-950 relative overflow-hidden ${snapStart}`}
    >
      <div className="absolute inset-0 grid-pattern-dense opacity-40" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        <TiltCard className="w-full" intensity={8}>
        <GlowBorder className="w-full" surfaceClassName="p-0 overflow-hidden bg-zinc-950">
          <div className="grid grid-cols-2 gap-px bg-zinc-800 md:grid-cols-3 lg:grid-cols-5">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.06, ease: "easeOut" }}
                className="flex flex-col items-center justify-center bg-zinc-950 px-4 py-6"
              >
                <div className="mb-1 font-mono text-3xl font-bold tabular-nums tracking-tight text-white">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} inView={inView} />
                </div>
                <div className="text-center text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </GlowBorder>
        </TiltCard>
      </div>
    </section>
  );
}
