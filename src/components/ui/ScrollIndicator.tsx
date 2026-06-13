"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface ScrollIndicatorProps {
  visible: boolean;
  className?: string;
}

export function ScrollIndicator({ visible, className = "" }: ScrollIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 0.5 : 0 }}
      transition={{ duration: 0.4 }}
      className={`flex items-center justify-center ${className}`}
      style={{
        animation: visible ? "bounce-gentle 2s ease-in-out infinite" : "none",
      }}
    >
      <ChevronDown className="w-8 h-8 text-[#8a8f98]" />
    </motion.div>
  );
}
