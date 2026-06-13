"use client";

import { motion } from "framer-motion";
import { HorizontalDivider } from "@/components/ui/HorizontalDivider";

export function ProblemSection() {
  return (
    <section id="problem" className="relative w-full pt-40 pb-30">
      <div className="max-w-[900px] mx-auto px-6">
        {/* Divider Line */}
        <HorizontalDivider origin="left" />

        {/* Problem Statement */}
        <div className="mt-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="text-5xl font-bold leading-[1.1] tracking-tight text-white"
            style={{ textWrap: "balance" }}
          >
            Web3 ecosystems are{" "}
            <span className="text-[#8a8f98]">fragmented</span>. User actions
            are <span className="text-[#8a8f98]">unstructured</span> and{" "}
            <span className="text-[#8a8f98]">unmeasurable</span>.
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
