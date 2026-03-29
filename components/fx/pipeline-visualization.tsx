"use client";

import { motion } from "framer-motion";

type PipelineVisualizationProps = {
  activeStep: number;
  totalSteps: number;
};

const STEP_VISUALS = [
  {
    // 01 Input Detection
    nodes: [
      { label: "DOM", x: 20, y: 15, color: "#2dd4bf" },
      { label: "CLIP", x: 80, y: 15, color: "#38bdf8" },
      { label: "COPY", x: 20, y: 45, color: "#818cf8" },
      { label: "SESSION", x: 80, y: 45, color: "#c084fc" },
      { label: "IMAGE", x: 20, y: 75, color: "#f472b6" },
      { label: "SCAN", x: 80, y: 75, color: "#22d3ee" },
    ],
    centerLabel: "INPUT",
    color: "#2dd4bf",
  },
  {
    // 02 Local Heuristics
    nodes: [
      { label: "Unicode", x: 15, y: 20, color: "#2dd4bf" },
      { label: "Pattern", x: 85, y: 20, color: "#38bdf8" },
      { label: "Encoding", x: 15, y: 70, color: "#818cf8" },
      { label: "Visibility", x: 85, y: 70, color: "#c084fc" },
    ],
    centerLabel: "HEURISTICS",
    color: "#38bdf8",
  },
  {
    // 03 Gemini Classification
    nodes: [
      { label: "Prompt", x: 20, y: 25, color: "#818cf8" },
      { label: "Schema", x: 80, y: 25, color: "#c084fc" },
      { label: "Retry ×3", x: 50, y: 78, color: "#f472b6" },
    ],
    centerLabel: "GEMINI",
    color: "#818cf8",
  },
  {
    // 04 Threat Confirmation
    nodes: [
      { label: "≥ 0.65", x: 25, y: 30, color: "#f87171" },
      { label: "≥ 0.8", x: 75, y: 30, color: "#fb923c" },
      { label: "Merge", x: 50, y: 75, color: "#2dd4bf" },
    ],
    centerLabel: "CONFIRM",
    color: "#f87171",
  },
  {
    // 05 Taxonomy + Severity
    nodes: [
      { label: "CRITICAL", x: 50, y: 10, color: "#f87171" },
      { label: "HIGH", x: 85, y: 35, color: "#fb923c" },
      { label: "MEDIUM", x: 85, y: 65, color: "#fbbf24" },
      { label: "LOW", x: 50, y: 88, color: "#a1a1aa" },
    ],
    centerLabel: "SEVERITY",
    color: "#fbbf24",
  },
  {
    // 06 Persist & Notify
    nodes: [
      { label: "Storage", x: 20, y: 25, color: "#2dd4bf" },
      { label: "Badge", x: 80, y: 25, color: "#38bdf8" },
      { label: "Remediate", x: 50, y: 78, color: "#22d3ee" },
    ],
    centerLabel: "PERSIST",
    color: "#22d3ee",
  },
];

export function PipelineVisualization({ activeStep, totalSteps }: PipelineVisualizationProps) {
  const visual = STEP_VISUALS[activeStep] || STEP_VISUALS[0];
  const progress = (activeStep + 1) / totalSteps;

  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: 800 }}>
      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern-dense opacity-20 rounded-xl" />

      {/* Central visualization */}
      <motion.div
        className="relative w-[340px] h-[340px]"
        key={activeStep}
        initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <svg width="340" height="340" viewBox="0 0 340 340" className="absolute inset-0">
          <defs>
            <radialGradient id={`pipeGrad-${activeStep}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={visual.color} stopOpacity="0.15" />
              <stop offset="100%" stopColor={visual.color} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Background glow */}
          <circle cx="170" cy="170" r="140" fill={`url(#pipeGrad-${activeStep})`} />

          {/* Outer ring */}
          <motion.circle
            cx="170"
            cy="170"
            r="130"
            fill="none"
            stroke={visual.color}
            strokeWidth="1"
            strokeOpacity="0.2"
            strokeDasharray="6 8"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "170px 170px" }}
          />

          {/* Inner ring */}
          <motion.circle
            cx="170"
            cy="170"
            r="80"
            fill="none"
            stroke={visual.color}
            strokeWidth="1.5"
            strokeOpacity="0.15"
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "170px 170px" }}
          />

          {/* Connection lines from nodes to center */}
          {visual.nodes.map((node, i) => {
            const nx = (node.x / 100) * 340;
            const ny = (node.y / 100) * 340;
            return (
              <motion.line
                key={`line-${activeStep}-${i}`}
                x1={170}
                y1={170}
                x2={nx}
                y2={ny}
                stroke={node.color}
                strokeWidth="1"
                strokeOpacity="0.15"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              />
            );
          })}

          {/* Progress arc */}
          <motion.circle
            cx="170"
            cy="170"
            r="145"
            fill="none"
            stroke={visual.color}
            strokeWidth="3"
            strokeOpacity="0.4"
            strokeLinecap="round"
            strokeDasharray={`${progress * 911} ${911 - progress * 911}`}
            strokeDashoffset="228"
            initial={{ strokeDasharray: `0 911` }}
            animate={{ strokeDasharray: `${progress * 911} ${911 - progress * 911}` }}
            transition={{ duration: 0.6 }}
            style={{ transformOrigin: "170px 170px" }}
          />
        </svg>

        {/* Node labels */}
        {visual.nodes.map((node, i) => (
          <motion.div
            key={`node-${activeStep}-${i}`}
            className="absolute font-mono text-[10px] px-2 py-1 rounded border backdrop-blur-sm"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
              color: node.color,
              borderColor: `${node.color}33`,
              backgroundColor: `${node.color}0d`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
          >
            {node.label}
          </motion.div>
        ))}

        {/* Center label */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div
            className="font-mono text-2xl font-bold tracking-tight mb-1"
            style={{ color: visual.color }}
          >
            {String(activeStep + 1).padStart(2, "0")}
          </div>
          <div
            className="font-mono text-[10px] uppercase tracking-widest"
            style={{ color: `${visual.color}99` }}
          >
            {visual.centerLabel}
          </div>
        </motion.div>

        {/* Pulsing dots at intersection points */}
        {visual.nodes.map((node, i) => {
          const nx = (node.x / 100) * 340;
          const ny = (node.y / 100) * 340;
          const midX = (nx + 170) / 2;
          const midY = (ny + 170) / 2;
          return (
            <motion.div
              key={`pulse-${activeStep}-${i}`}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                left: midX,
                top: midY,
                backgroundColor: node.color,
                transform: "translate(-50%, -50%)",
              }}
              animate={{
                opacity: [0.3, 0.8, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </motion.div>

      {/* Step indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            style={{
              backgroundColor: i <= activeStep ? visual.color : "#3f3f46",
              width: i === activeStep ? 20 : 6,
              height: 6,
            }}
            animate={{
              width: i === activeStep ? 20 : 6,
              backgroundColor: i <= activeStep ? visual.color : "#3f3f46",
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      {/* Status text */}
      <motion.div
        className="absolute top-4 right-4 text-right pointer-events-none"
        key={`status-${activeStep}`}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="font-mono text-[10px] text-zinc-500">
          STAGE {activeStep + 1}/{totalSteps}
        </div>
        <div
          className="font-mono text-[10px] mt-0.5"
          style={{ color: `${visual.color}99` }}
        >
          {Math.round(progress * 100)}% COMPLETE
        </div>
      </motion.div>
    </div>
  );
}
