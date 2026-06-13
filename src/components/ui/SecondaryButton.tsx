"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SecondaryButtonProps {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}

export function SecondaryButton({
  children,
  icon,
  className = "",
  onClick,
  href,
}: SecondaryButtonProps) {
  const baseClasses = `
    relative inline-flex items-center justify-center gap-2
    bg-transparent
    border border-[rgba(255,255,255,0.12)]
    rounded-lg
    px-7 py-3
    text-sm font-medium
    text-white
    transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
    hover:border-[rgba(255,255,255,0.25)]
    hover:bg-[rgba(255,255,255,0.04)]
    hover:-translate-y-[1px]
    cursor-pointer
    ${className}
  `;

  const content = (
    <>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -1 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className={baseClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -1 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={baseClasses}
    >
      {content}
    </motion.button>
  );
}
