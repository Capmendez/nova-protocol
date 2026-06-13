"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HorizontalDivider } from "@/components/ui/HorizontalDivider";

export function SolutionSection() {
  return (
    <section id="solution" className="relative w-full pt-40 pb-30">
      <div className="max-w-[900px] mx-auto px-6">
        {/* Section Heading */}
        <SectionHeading
          overline="THE SOLUTION"
          heading="One Coordination Layer"
          subtitle="NOVA introduces a unified coordination layer that transforms participation into structured execution and verifiable outcomes."
        />

        {/* Centered Divider */}
        <div className="flex justify-center mt-8">
          <HorizontalDivider origin="center" opacity={0.4} className="w-[200px]" />
        </div>

        {/* Description Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mt-16 text-base leading-[1.7] text-[#8a8f98] max-w-[720px]"
        >
          For too long, Web3 has operated in silos. Wallets, dApps, DAOs, and
          identity systems exist as separate islands of activity. NOVA bridges
          these fragments into a cohesive execution layer — structuring every
          interaction, mapping every identity, and rewarding every contribution.
          The result is a protocol that makes Web3 participation meaningful,
          measurable, and monetizable.
        </motion.p>
      </div>
    </section>
  );
}
