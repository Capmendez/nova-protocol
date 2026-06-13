"use client";

import { motion } from "framer-motion";
import { GitBranch, FileText, BookOpen } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { SecondaryButton } from "./ui/SecondaryButton";

export function Navigation() {
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 50;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{
        backgroundColor: isScrolled ? "rgba(10, 10, 10, 0.85)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled
          ? "1px solid rgba(255, 255, 255, 0.06)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-[900px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="text-sm font-bold tracking-[0.1em] uppercase text-white"
        >
          NOVA PROTOCOL
        </a>

        {/* Center - GitHub icon */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8a8f98] hover:text-white transition-colors duration-200"
        >
          <GitBranch className="w-6 h-6" strokeWidth={1.5} />
        </a>

        {/* Right - Nav links */}
        <div className="flex items-center gap-6">
          <a
            href="#docs"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-[#8a8f98] hover:text-white transition-colors duration-200"
          >
            <FileText className="w-4 h-4" strokeWidth={1.5} />
            Docs
          </a>
          <a
            href="#blog"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-[#8a8f98] hover:text-white transition-colors duration-200"
          >
            <BookOpen className="w-4 h-4" strokeWidth={1.5} />
            Blog
          </a>
          <SecondaryButton className="text-xs py-2 px-4">
            Get Started
          </SecondaryButton>
        </div>
      </div>
    </motion.nav>
  );
}
