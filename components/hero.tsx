"use client";

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Shield } from "lucide-react";
import { GITHUB_REPO_URL } from "@/lib/site";
import { snapMajor } from "@/lib/section-snap";
import { Magnetic } from "@/components/magnetic";
import { HeroHyperRings } from "@/components/fx/hero-hyper-rings";
import { HeroOrbitalChips } from "@/components/fx/hero-orbital-chips";
import { HeroThreatLive } from "@/components/fx/hero-threat-live";

const HEADLINE_WORDS = [
  "Stop",
  "prompt",
  "injection.",
  "Before",
  "it",
  "reaches",
  "your",
  "LLM.",
];

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 24 });
  const smy = useSpring(my, { stiffness: 60, damping: 24 });
  const gridX = useTransform(smx, [-0.5, 0.5], reduce ? [0, 0] : [-18, 18]);
  const gridY = useTransform(smy, [-0.5, 0.5], reduce ? [0, 0] : [-14, 14]);

  function onHeroMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onHeroLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.section
      className="min-h-screen pt-[60px] relative flex flex-col"
      onMouseMove={onHeroMove}
      onMouseLeave={onHeroLeave}
    >
      <motion.div
        className="absolute inset-0 grid-pattern will-change-transform"
        style={{ x: gridX, y: gridY }}
        aria-hidden
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,255,255,0.028) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div
        className="absolute -left-[20%] top-[15%] h-[min(55vw,420px)] w-[min(55vw,420px)] rounded-full bg-teal-500/20 blur-[100px] hero-orb pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute -right-[15%] bottom-[10%] h-[min(50vw,380px)] w-[min(50vw,380px)] rounded-full bg-violet-600/20 blur-[110px] hero-orb-alt pointer-events-none"
        aria-hidden
      />

      <HeroHyperRings mx={smx} my={smy} />

      {/* Content */}
      <div className="relative z-10 flex-1 min-h-0 mx-auto w-full max-w-7xl px-6 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start w-full py-6">
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-8 inline-flex items-center gap-2 rounded border border-zinc-700 bg-zinc-900/60 px-3 py-1 backdrop-blur-sm transition-colors hover:border-zinc-600"
          >
            <Shield size={11} className="text-zinc-400" strokeWidth={2} />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              Chrome Web Store · MV3 · Zero Backend · Gemini-Powered
            </span>
          </motion.div>

          <div className="mb-6">
            <h1 className="text-[56px] font-bold leading-[1.0] tracking-[-0.04em] text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:text-[68px] lg:text-[76px]">
              {HEADLINE_WORDS.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.22 + i * 0.065,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`mr-[0.22em] inline-block ${word === "injection." ? "text-red-400" : ""}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.85, ease: "easeOut" }}
            className="mb-10 max-w-lg text-lg leading-relaxed text-zinc-400"
          >
            Sentiency detects, classifies, and remediates adversarial AI content in real time —
            directly in your browser. No servers. No telemetry. No compromise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 1.05 }}
            className="mb-10 flex flex-col flex-wrap items-start gap-3 sm:flex-row sm:items-center"
          >
            <Magnetic strength={0.55}>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_12px_40px_rgba(0,0,0,0.35)] transition-all duration-150 hover:bg-zinc-100 active:scale-[0.98]"
              >
                Add to Chrome
                <ArrowRight size={15} strokeWidth={2.5} />
              </a>
            </Magnetic>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-400 transition-colors duration-150 hover:border-zinc-500 hover:text-white"
            >
              <Github size={15} />
              View on GitHub
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.25 }}
            className="flex flex-wrap items-center gap-x-5 gap-y-1.5"
          >
            {["Free", "No account required", "No data leaves your device"].map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-600"
              >
                <span className="inline-block h-1 w-1 rounded-full bg-zinc-700" />
                {item}
              </span>
            ))}
          </motion.div>

          <HeroOrbitalChips />
        </div>

        {/* Right side — Live Threat Detection Panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block"
          style={{ height: "calc(100vh - 140px)", maxHeight: 700 }}
        >
          <HeroThreatLive mx={smx} my={smy} />
        </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <motion.div
            className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-600"
            animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            Scroll
          </motion.div>
          <div className="relative h-10 w-px overflow-hidden rounded-full bg-zinc-800">
            <motion.div
              className="w-full bg-gradient-to-b from-teal-400/80 to-violet-500/80"
              initial={{ height: 0, y: 0 }}
              animate={{ height: "100%", y: ["0%", "100%"] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
