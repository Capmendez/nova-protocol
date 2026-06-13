"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  overline: string;
  heading: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  overline,
  heading,
  subtitle,
  className = "",
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
      className={`${alignClass} ${className}`}
    >
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="text-xs font-medium tracking-[0.1em] uppercase text-[#8a8f98]"
      >
        {overline}
      </motion.p>

      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="mt-4 text-5xl font-bold tracking-tight text-white"
      >
        {heading}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mt-4 text-base text-[#8a8f98] max-w-xl"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
