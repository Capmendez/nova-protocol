"use client";

import { motion } from "framer-motion";
import { Rocket, FileText } from "lucide-react";
import { AnimatedPillBadge } from "@/components/ui/AnimatedPillBadge";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { DotGridPattern } from "@/components/ui/DotGridPattern";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { useScrollPosition } from "@/hooks/useScrollPosition";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.7,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  }),
};

export function HeroSection() {
  const scrollY = useScrollPosition();
  const showScrollIndicator = scrollY < 100;

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Dot Grid Background */}
      <DotGridPattern />

      {/* Hero Content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center flex flex-col items-center">
        {/* Pill Badge */}
        <AnimatedPillBadge text="Live on Mainnet" className="mb-8" />

        {/* Title */}
        <motion.h1
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-6xl md:text-7xl font-extrabold tracking-[-0.04em] uppercase text-white"
        >
          NOVA PROTOCOL
        </motion.h1>

        {/* Gradient Underline */}
        <motion.div
          custom={0.5}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.6, scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="w-[160px] h-0.5 mt-4 origin-center relative overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, #e5e7eb 0%, #ffffff 50%, #6b7280 100%)",
          }}
        >
          {/* Underline shimmer */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
              backgroundSize: "60px 100%",
              backgroundRepeat: "no-repeat",
              animation: "shimmer 4s ease-in-out infinite",
            }}
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          custom={0.6}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 text-xl md:text-2xl font-normal text-[#8a8f98] max-w-[600px] leading-relaxed"
        >
          AI Coordination Layer for Web3 Execution, Identity, and Rewards
          {/* Subtle underline on subtitle */}
          <span
            className="block w-full h-px mt-2 opacity-50"
            style={{
              background:
                "linear-gradient(90deg, #e5e7eb 0%, #ffffff 50%, #6b7280 100%)",
            }}
          />
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          custom={0.8}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <PrimaryButton icon={<Rocket className="w-4 h-4" />}>
            Launch App
          </PrimaryButton>
          <SecondaryButton icon={<FileText className="w-4 h-4" />}>
            View Docs
          </SecondaryButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <ScrollIndicator visible={showScrollIndicator} />
      </div>
    </section>
  );
}
