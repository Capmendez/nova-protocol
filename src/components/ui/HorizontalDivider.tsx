"use client";

import { motion } from "framer-motion";

interface HorizontalDividerProps {
  className?: string;
  origin?: "left" | "center";
  opacity?: number;
  fullWidth?: boolean;
}

export function HorizontalDivider({
  className = "",
  origin = "left",
  opacity = 0.3,
  fullWidth = false,
}: HorizontalDividerProps) {
  const originClass = origin === "center" ? "origin-center" : "origin-left";

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className={`h-px ${originClass} ${fullWidth ? "w-full" : "w-full"} ${className}`}
      style={{
        background:
          "linear-gradient(90deg, #e5e7eb 0%, #ffffff 50%, #6b7280 100%)",
        opacity,
      }}
    />
  );
}
