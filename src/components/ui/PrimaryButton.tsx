"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  large?: boolean;
  onClick?: () => void;
}

export function PrimaryButton({
  children,
  icon,
  className = "",
  large = false,
  onClick,
}: PrimaryButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={`
        relative inline-flex items-center justify-center gap-2
        bg-[rgba(10,10,10,0.9)] backdrop-blur-[8px]
        border border-transparent
        rounded-lg
        font-medium tracking-wide
        text-white
        transition-shadow
        hover:shadow-[0_8px_24px_rgba(74,158,255,0.15)]
        ${
          large
            ? "px-10 py-4 text-base font-semibold rounded-[10px]"
            : "px-7 py-3 text-sm"
        }
        ${className}
      `}
      style={{
        backgroundImage: `linear-gradient(#0a0a0a, #0a0a0a), linear-gradient(180deg, #60a5fa 0%, #93c5fd 50%, #3b82f6 100%)`,
        backgroundOrigin: "border-box",
        backgroundClip: "padding-box, border-box",
      }}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </motion.button>
  );
}
