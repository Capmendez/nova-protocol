"use client";

import { motion } from "framer-motion";

interface DotGridPatternProps {
  className?: string;
}

export function DotGridPattern({ className = "" }: DotGridPatternProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      transition={{ delay: 0.1, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    />
  );
}
