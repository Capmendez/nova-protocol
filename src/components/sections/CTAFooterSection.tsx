"use client";

import { motion } from "framer-motion";
import { Rocket, GitBranch, ExternalLink } from "lucide-react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { HorizontalDivider } from "@/components/ui/HorizontalDivider";

export function CTAFooterSection() {
  return (
    <section id="cta" className="relative w-full pt-52 pb-16">
      {/* Top Line */}
      <HorizontalDivider fullWidth opacity={0.2} />

      {/* CTA Block */}
      <div className="max-w-[900px] mx-auto px-6 mt-24 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-5xl font-bold leading-[1.1] tracking-tight text-white max-w-[700px] mx-auto"
        >
          Build Better Coordinated Web3 Ecosystems
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
          className="mt-6 text-base leading-[1.7] text-[#8a8f98] max-w-[560px] mx-auto"
        >
          Join the next generation of Web3 infrastructure. NOVA Protocol
          provides the coordination layer that turns fragmented participation
          into structured, measurable, and rewarding ecosystems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="mt-10"
        >
          <PrimaryButton
            large
            icon={<Rocket className="w-5 h-5" />}
          >
            Launch App
          </PrimaryButton>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="max-w-[900px] mx-auto px-6 mt-40"
      >
        {/* Footer Divider */}
        <HorizontalDivider opacity={0.3} />

        {/* Footer Content */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <span className="text-sm font-bold tracking-[0.1em] uppercase text-white">
            NOVA PROTOCOL
          </span>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            <a
              href="#docs"
              className="text-sm text-[#8a8f98] hover:text-white transition-colors duration-200"
            >
              Docs
            </a>
            <a
              href="#blog"
              className="text-sm text-[#8a8f98] hover:text-white transition-colors duration-200"
            >
              Blog
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8a8f98] hover:text-white transition-colors duration-200"
            >
              <GitBranch className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8a8f98] hover:text-white transition-colors duration-200"
            >
              <ExternalLink className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-6 border-t border-[rgba(255,255,255,0.04)] flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xs text-[#8a8f98] opacity-60">
            &copy; 2026 NOVA Protocol
          </span>
          <span className="text-xs text-[#8a8f98] opacity-60">
            Built for the future of Web3
          </span>
        </div>
      </motion.footer>
    </section>
  );
}
