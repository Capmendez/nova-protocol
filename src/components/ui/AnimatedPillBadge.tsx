"use client";

import { motion } from "framer-motion";

interface AnimatedPillBadgeProps {
  text: string;
  className?: string;
}

export function AnimatedPillBadge({
  text,
  className = "",
}: AnimatedPillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className={`
        relative inline-flex items-center gap-2
        rounded-full px-4 py-1.5
        bg-gradient-to-r from-[rgba(245,158,11,0.08)] to-transparent
        border border-[rgba(245,158,11,0.15)]
        text-xs font-medium text-[#f59e0b]
        overflow-hidden
        ${className}
      `}
    >
      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none rounded-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
        }}
      />

      {/* Shimmer sweep */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden rounded-full"
        style={{
          backgroundImage:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
          backgroundSize: "80px 100%",
          backgroundRepeat: "no-repeat",
          animation: "shimmer 3s ease-in-out infinite",
        }}
      />

      <span className="relative z-10 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] flex-shrink-0" />
        {text}
      </span>
    </motion.div>
  );
}
