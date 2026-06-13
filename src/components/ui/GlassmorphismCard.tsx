"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassmorphismCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  topAccent?: string;
  leftAccent?: string;
}

export function GlassmorphismCard({
  children,
  className = "",
  hover = true,
  topAccent,
  leftAccent,
}: GlassmorphismCardProps) {
  const accentStyle: React.CSSProperties = {};
  if (topAccent) {
    accentStyle.borderImage = `linear-gradient(90deg, ${topAccent}) 1`;
    accentStyle.borderTop = "2px solid";
    accentStyle.borderImageSlice = "1 0 0 0";
  }
  if (leftAccent) {
    accentStyle.borderImage = `linear-gradient(180deg, ${leftAccent}) 1`;
    accentStyle.borderLeft = "3px solid";
    accentStyle.borderImageSlice = "0 0 0 1";
  }

  const cardContent = (
    <div
      className={`
        relative rounded-2xl p-8
        bg-[rgba(26,26,26,0.6)]
        backdrop-blur-[12px]
        border border-[rgba(255,255,255,0.08)]
        shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]
        overflow-hidden
        ${className}
      `}
      style={accentStyle}
    >
      {children}
    </div>
  );

  if (!hover) return cardContent;

  return (
    <motion.div
      whileHover={{
        y: -4,
        borderColor: "rgba(255, 255, 255, 0.14)",
      }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="cursor-default"
      style={{
        borderRadius: "16px",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.4)",
      }}
    >
      {cardContent}
    </motion.div>
  );
}
