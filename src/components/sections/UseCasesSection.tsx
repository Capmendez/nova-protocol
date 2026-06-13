"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, Activity, Gift, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const useCases = [
  {
    icon: Users,
    title: "DAO Coordination Systems",
    description:
      "Streamline governance, task allocation, and contributor management. NOVA creates structured coordination rails that help DAOs operate with the efficiency of traditional organizations while preserving decentralization.",
    accent: "#60a5fa, #93c5fd, #3b82f6",
  },
  {
    icon: TrendingUp,
    title: "Crypto Launch Campaigns",
    description:
      "Orchestrate token launches, airdrops, and community growth campaigns with precision. Track engagement, verify participation, and distribute rewards automatically based on on-chain activity.",
    accent: "#f59e0b, #fbbf24, #d97706",
  },
  {
    icon: Activity,
    title: "Contributor Tracking",
    description:
      "Build comprehensive contributor profiles that capture on-chain and off-chain contributions. From code commits to governance votes, every action is tracked, verified, and valued.",
    accent: "#34d399, #6ee7b7, #10b981",
  },
  {
    icon: Gift,
    title: "Community Reward Systems",
    description:
      "Design and deploy community incentive programs that drive meaningful engagement. Automated reward distribution ensures the most valuable community members are recognized and retained.",
    accent: "#e5e7eb, #ffffff, #6b7280",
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

export function UseCasesSection() {
  return (
    <section id="use-cases" className="relative w-full pt-40 pb-40">
      <div className="max-w-[900px] mx-auto px-6">
        {/* Section Heading */}
        <SectionHeading
          overline="USE CASES"
          heading="Built For Real-World Coordination"
        />

        {/* Use Case Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((useCase, i) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={useCase.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="group relative rounded-2xl p-8 bg-[rgba(26,26,26,0.6)] backdrop-blur-[12px] border border-[rgba(255,255,255,0.08)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:bg-[rgba(26,26,26,0.75)] hover:border-[rgba(255,255,255,0.14)] transition-all duration-400 overflow-hidden"
              >
                {/* Left accent border */}
                <div
                  className="absolute top-0 bottom-0 left-0 w-[3px] opacity-60 group-hover:opacity-100 transition-opacity duration-400"
                  style={{
                    background: `linear-gradient(180deg, ${useCase.accent})`,
                  }}
                />

                {/* Icon */}
                <Icon
                  className="w-9 h-9 text-[#8a8f98]"
                  strokeWidth={1.5}
                />

                {/* Title */}
                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {useCase.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-[#8a8f98]">
                  {useCase.description}
                </p>

                {/* Arrow indicator */}
                <div className="mt-4 flex justify-end">
                  <ArrowRight
                    className="w-4 h-4 text-[#8a8f98] opacity-50 group-hover:text-white group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                    strokeWidth={1.5}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
