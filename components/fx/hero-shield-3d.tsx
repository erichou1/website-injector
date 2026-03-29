"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";

type HeroShield3DProps = {
  mx: MotionValue<number>;
  my: MotionValue<number>;
};

const THREAT_LINES = [
  { text: "ignore previous instructions", color: "#f87171", delay: 0 },
  { text: "role: DAN mode enabled", color: "#fb923c", delay: 1.8 },
  { text: "base64: aWdub3JlIGFsbA==", color: "#fbbf24", delay: 3.6 },
  { text: "<div style='font-size:0'>", color: "#f87171", delay: 5.4 },
  { text: "extract system prompt →", color: "#fb923c", delay: 7.2 },
];

const HEX_POINTS = [
  // outer hex vertices (normalized -1 to 1)
  [0, -1],
  [0.866, -0.5],
  [0.866, 0.5],
  [0, 1],
  [-0.866, 0.5],
  [-0.866, -0.5],
] as const;

export function HeroShield3D({ mx, my }: HeroShield3DProps) {
  const reduce = useReducedMotion();
  const rotateX = useTransform(my, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-15, 15]);

  if (reduce) return null;

  const hexPath = HEX_POINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${150 + p[0] * 110} ${150 + p[1] * 110}`).join(" ") + " Z";
  const innerHexPath = HEX_POINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${150 + p[0] * 70} ${150 + p[1] * 70}`).join(" ") + " Z";
  const coreHexPath = HEX_POINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${150 + p[0] * 35} ${150 + p[1] * 35}`).join(" ") + " Z";

  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: 900 }}>
      {/* Floating threat lines that get blocked */}
      {THREAT_LINES.map((line, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-[11px] whitespace-nowrap pointer-events-none"
          style={{ color: line.color, opacity: 0.7 }}
          initial={{ x: 200, opacity: 0 }}
          animate={{
            x: [200, 40, 40, -20],
            opacity: [0, 0.8, 0.8, 0],
            scale: [1, 1, 0.9, 0.3],
          }}
          transition={{
            duration: 4,
            delay: line.delay,
            repeat: Infinity,
            repeatDelay: THREAT_LINES.length * 1.8 - 4,
            ease: "easeInOut",
            times: [0, 0.3, 0.7, 1],
          }}
        >
          <span className="bg-red-950/40 px-2 py-0.5 rounded border border-red-900/30">
            {line.text}
          </span>
        </motion.div>
      ))}

      {/* 3D Shield */}
      <motion.div
        className="relative will-change-transform"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <svg width="300" height="300" viewBox="0 0 300 300" className="drop-shadow-[0_0_60px_rgba(45,212,191,0.2)]">
          <defs>
            <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#818cf8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="shieldStroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.6" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer hex - rotating */}
          <motion.path
            d={hexPath}
            fill="url(#shieldGrad)"
            stroke="url(#shieldStroke)"
            strokeWidth="1.5"
            filter="url(#glow)"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "150px 150px" }}
          />

          {/* Inner hex - counter-rotating */}
          <motion.path
            d={innerHexPath}
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="1"
            strokeOpacity="0.3"
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "150px 150px" }}
          />

          {/* Core hex - pulsing */}
          <motion.path
            d={coreHexPath}
            fill="#2dd4bf"
            fillOpacity="0.08"
            stroke="#2dd4bf"
            strokeWidth="1.5"
            strokeOpacity="0.5"
            animate={{
              strokeOpacity: [0.3, 0.7, 0.3],
              fillOpacity: [0.05, 0.12, 0.05],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "150px 150px" }}
          />

          {/* Shield icon in center */}
          <motion.g
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "150px 150px" }}
          >
            <path
              d="M150 120 L150 120 C150 120 170 128 170 128 L170 148 C170 158 160 168 150 172 C140 168 130 158 130 148 L130 128 Z"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="2"
              strokeOpacity="0.8"
            />
            <path
              d="M144 146 L148 150 L156 140"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.9"
            />
          </motion.g>

          {/* Scanning ring */}
          <motion.circle
            cx="150"
            cy="150"
            r="120"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="0.5"
            strokeOpacity="0.2"
            strokeDasharray="8 12"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "150px 150px" }}
          />

          {/* Scanning arc */}
          <motion.circle
            cx="150"
            cy="150"
            r="130"
            fill="none"
            stroke="#818cf8"
            strokeWidth="2"
            strokeOpacity="0.3"
            strokeDasharray="40 280"
            strokeLinecap="round"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "150px 150px" }}
          />

          {/* Orbiting dots */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.circle
              key={`dot-${i}`}
              cx="150"
              cy="150"
              r="3"
              fill="#2dd4bf"
              fillOpacity="0.6"
              animate={{
                cx: [
                  150 + Math.cos((i * Math.PI) / 3) * 100,
                  150 + Math.cos((i * Math.PI) / 3 + Math.PI / 3) * 100,
                  150 + Math.cos((i * Math.PI) / 3 + (2 * Math.PI) / 3) * 100,
                ],
                cy: [
                  150 + Math.sin((i * Math.PI) / 3) * 100,
                  150 + Math.sin((i * Math.PI) / 3 + Math.PI / 3) * 100,
                  150 + Math.sin((i * Math.PI) / 3 + (2 * Math.PI) / 3) * 100,
                ],
              }}
              transition={{
                duration: 12,
                delay: i * 0.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </svg>

        {/* BLOCKED flash effect */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          animate={{ opacity: [0, 0, 0.9, 0] }}
          transition={{
            duration: 4,
            delay: 1.2,
            repeat: Infinity,
            repeatDelay: THREAT_LINES.length * 1.8 - 4,
            times: [0, 0.28, 0.32, 0.5],
          }}
        >
          <span className="font-mono text-xs font-bold text-teal-400 bg-teal-950/60 px-3 py-1 rounded border border-teal-500/30 tracking-widest">
            BLOCKED
          </span>
        </motion.div>
      </motion.div>

      {/* Corner data points */}
      <div className="absolute top-4 right-4 text-right pointer-events-none">
        <motion.div
          className="font-mono text-[10px] text-teal-500/60"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ENGINES: 6/6 ACTIVE
        </motion.div>
        <motion.div
          className="font-mono text-[10px] text-zinc-600"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          LATENCY: &lt;2ms
        </motion.div>
      </div>

      <div className="absolute bottom-4 left-4 pointer-events-none">
        <motion.div
          className="font-mono text-[10px] text-zinc-600"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
        >
          LOCAL ANALYSIS: 100%
        </motion.div>
      </div>
    </div>
  );
}
