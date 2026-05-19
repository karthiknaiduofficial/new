"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TIMELINE } from "@/lib/constants";

export function Timeline() {
  return (
    <section className="relative bg-bg-alt px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>The Arc</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="display-section mt-6 text-text-primary"
          >
            Nine years of building things
            <br />
            <span className="font-display italic font-light text-gold">
              that weren't supposed to work.
            </span>
          </motion.h2>
        </motion.div>

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="relative mt-20"
        >
          {/* Vertical line */}
          <div
            aria-hidden
            className="absolute left-[88px] top-2 bottom-2 w-px bg-gold/30 md:left-[112px]"
          />

          {TIMELINE.map((entry) => (
            <motion.li
              variants={fadeUp}
              key={entry.year}
              className="relative grid grid-cols-[80px_1fr] gap-8 pb-14 last:pb-0 md:grid-cols-[104px_1fr]"
            >
              <div className="font-display text-3xl text-gold md:text-4xl">
                {entry.year}
              </div>

              {/* Node */}
              <div
                aria-hidden
                className={`absolute left-[80px] top-2 h-3 w-3 -translate-x-1/2 rounded-full md:left-[104px] ${
                  entry.current
                    ? "bg-gold shadow-[0_0_0_6px_rgba(201,168,76,0.18)] animate-pulse"
                    : "bg-gold/60"
                }`}
              />

              <div className="pl-4 md:pl-8">
                <p className="text-[15px] leading-[1.8] text-text-muted">
                  <span className={entry.current ? "text-text-primary" : ""}>
                    {entry.body}
                  </span>
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
