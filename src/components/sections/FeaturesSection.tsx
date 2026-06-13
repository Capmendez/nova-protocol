"use client";

import { motion } from "framer-motion";
import { Cpu, Network, Award, Layers } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HorizontalDivider } from "@/components/ui/HorizontalDivider";

const features = [
  {
    icon: Cpu,
    title: "AI Execution Engine",
    description:
      "Autonomous task orchestration powered by intelligent agents. NOVA's execution engine translates intent into on-chain and off-chain actions, coordinating complex workflows across protocols without manual intervention.",
    accent: "#60a5fa, #93c5fd, #3b82f6",
    iconColor: "#60a5fa",
  },
  {
    icon: Network,
    title: "Identity Graph Layer",
    description:
      "A unified identity graph that connects wallet addresses, social profiles, on-chain history, and reputation scores into a single verifiable identity layer — privacy-preserving and user-controlled.",
    accent: "#e5e7eb, #ffffff, #6b7280",
    iconColor: "#e5e7eb",
  },
  {
    icon: Award,
    title: "Reward System",
    description:
      "Programmable reward distribution that ties contributions directly to outcomes. From automated airdrops to milestone-based incentives, NOVA ensures every valuable action is recognized and compensated.",
    accent: "#f59e0b, #fbbf24, #d97706",
    iconColor: "#f59e0b",
  },
  {
    icon: Layers,
    title: "Coordination Protocol Layer",
    description:
      "The foundational protocol that connects execution, identity, and rewards into a coherent system. Smart contracts govern coordination rules, ensuring trustless, transparent, and efficient ecosystem operation.",
    accent: "#34d399, #6ee7b7, #10b981",
    iconColor: "#34d399",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  }),
};

export function FeaturesSection() {
  return (
    <section id="features" className="relative w-full pt-40 pb-40">
      {/* Top decorative line */}
      <HorizontalDivider fullWidth opacity={0.15} />

      <div className="max-w-[900px] mx-auto px-6 mt-20">
        {/* Section Heading */}
        <SectionHeading overline="CORE FEATURES" heading="What NOVA Enables" />

        {/* Feature Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="group relative rounded-2xl p-8 bg-[rgba(26,26,26,0.6)] backdrop-blur-[12px] border border-[rgba(255,255,255,0.08)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.14)] transition-colors duration-400 overflow-hidden"
              >
                {/* Top accent border */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-70 group-hover:opacity-100 transition-opacity duration-400"
                  style={{
                    background: `linear-gradient(90deg, ${feature.accent})`,
                  }}
                />

                {/* Icon */}
                <Icon
                  className="w-10 h-10 transition-colors duration-400"
                  strokeWidth={1.5}
                  style={{ color: feature.iconColor, opacity: 0.6 }}
                />

                {/* Title */}
                <h3 className="mt-6 text-2xl font-semibold text-white">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-[#8a8f98]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="mt-40">
        <HorizontalDivider fullWidth opacity={0.15} />
      </div>
    </section>
  );
}
