"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const STATS = [
  { value: "8,000+", label: "Businesses on Platform" },
  { value: "$1M+", label: "Year One Revenue" },
  { value: "14+", label: "Preschool Branches" },
  { value: "300+", label: "White-Label Agencies" },
  { value: "0", label: "VC Funding Raised" },
];

export function Numbers() {
  return (
    <section className="relative overflow-hidden bg-bg-primary px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 60%)",
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={stagger}
        className="mx-auto max-w-8xl text-center"
      >
        <motion.h2
          variants={fadeUp}
          className="display-section text-text-primary"
        >
          Numbers, <span className="font-display italic font-light text-gold">not narratives.</span>
        </motion.h2>

        <motion.div
          variants={stagger}
          className="mt-20 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 lg:grid-cols-5"
        >
          {STATS.map((stat) => (
            <motion.div
              variants={fadeUp}
              key={stat.label}
              className="flex flex-col items-center"
            >
              <div className="display-number text-5xl text-gold md:text-6xl lg:text-7xl">
                {stat.value}
              </div>
              <div className="mt-4 max-w-[140px] text-[11px] uppercase tracking-label text-text-muted">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-20 max-w-xl text-[15px] text-text-muted"
        >
          Built in Bangalore. No shortcuts. No investors. No excuses.
        </motion.p>
      </motion.div>
    </section>
  );
}
