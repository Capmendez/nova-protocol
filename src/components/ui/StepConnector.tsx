"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface StepConnectorProps {
  delay?: number;
  className?: string;
}

export function StepConnector({ delay = 0, className = "" }: StepConnectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className={`hidden md:flex items-center justify-center ${className}`}
      style={{
        animation: "pulse-opacity 2s ease-in-out infinite",
      }}
    >
      <ChevronRight className="w-5 h-5 text-[#8a8f98]" />
      <ChevronRight className="w-5 h-5 text-[#8a8f98] -ml-2" />
    </motion.div>
  );
}
