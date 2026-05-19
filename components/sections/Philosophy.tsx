"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BELIEFS } from "@/lib/constants";

export function Philosophy() {
  return (
    <section className="relative bg-bg-alt px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40">
      <div className="mx-auto grid max-w-8xl gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="lg:sticky lg:top-32 lg:self-start"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>How I Think</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="display-section mt-6 text-text-primary"
          >
            Thinks like a marketer.
            <br />
            <span className="font-display italic font-light text-gold">
              Builds like an engineer.
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-8 text-[16px] leading-[1.85] text-text-muted"
          >
            Most founders are one or the other. I operate at the intersection –
            understanding the customer journey at a cellular level, then
            engineering the systems to automate it entirely.
          </motion.p>
        </motion.div>

        {/* Right — Beliefs */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="space-y-1"
        >
          {BELIEFS.map((belief, i) => (
            <motion.div
              variants={fadeUp}
              key={belief.title}
              className="group border-t border-border-subtle py-8"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-display text-2xl text-gold/60 group-hover:text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-light text-text-primary md:text-3xl">
                    {belief.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-text-muted">
                    {belief.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
