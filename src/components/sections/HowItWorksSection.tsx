"use client";

import { motion } from "framer-motion";
import { Wallet, MousePointer, Coins } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HorizontalDivider } from "@/components/ui/HorizontalDivider";
import { StepConnector } from "@/components/ui/StepConnector";

const steps = [
  {
    number: "01",
    icon: Wallet,
    title: "Connect Wallet",
    description:
      "Link your wallet to establish your identity on the NOVA network. Your on-chain history and reputation are instantly mapped into the identity graph.",
  },
  {
    number: "02",
    icon: MousePointer,
    title: "Perform Actions",
    description:
      "Participate in Web3 activities — vote in governance, contribute to projects, engage with protocols. Every action is captured and structured by the execution engine.",
  },
  {
    number: "03",
    icon: Coins,
    title: "Earn Rewards",
    description:
      "Receive programmatic rewards based on your verified contributions. Rewards are distributed automatically through smart contracts tied to your identity graph.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  }),
};

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative w-full pt-40 pb-40">
      {/* Top decorative line */}
      <HorizontalDivider fullWidth opacity={0.15} />

      <div className="max-w-[900px] mx-auto px-6 mt-20">
        {/* Section Heading */}
        <SectionHeading
          overline="HOW IT WORKS"
          heading="Three Steps to Coordinated Execution"
          align="center"
        />

        {/* Steps Row */}
        <div className="mt-16 flex flex-col md:flex-row items-stretch gap-0">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === steps.length - 1;

            return (
              <div key={step.number} className="flex-1 flex items-stretch">
                {/* Step Card */}
                <motion.div
                  custom={i === 0 ? 0 : i === 1 ? 0.45 : 0.9}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  className="group flex-1 rounded-2xl p-8 bg-[rgba(26,26,26,0.6)] backdrop-blur-[12px] border border-[rgba(255,255,255,0.08)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.14)] transition-colors duration-400 text-center"
                >
                  {/* Step number badge */}
                  <div className="mx-auto w-10 h-10 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center">
                    <span className="text-sm font-bold text-white">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <Icon
                    className="mx-auto mt-6 w-12 h-12 text-[#4a9eff]"
                    strokeWidth={1.5}
                  />

                  {/* Title */}
                  <h3 className="mt-5 text-2xl font-semibold text-white">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-relaxed text-[#8a8f98]">
                    {step.description}
                  </p>
                </motion.div>

                {/* Connector (except after last card) */}
                {!isLast && (
                  <StepConnector
                    delay={i === 0 ? 0.3 : 0.75}
                    className="flex-shrink-0 self-center px-2"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
