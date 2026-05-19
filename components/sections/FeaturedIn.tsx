"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PullQuote } from "@/components/ui/PullQuote";
import { PRESS } from "@/lib/constants";

export function FeaturedIn() {
  return (
    <section className="relative bg-bg-alt px-6 py-24 md:px-16 md:py-32 lg:px-28">
      <div className="mx-auto max-w-8xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="flex flex-col items-center"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>As Featured In</SectionLabel>
          </motion.div>
        </motion.div>

        {/* Desktop static row */}
        <div className="mt-12 hidden flex-wrap items-center justify-center gap-x-12 gap-y-6 md:flex">
          {PRESS.map((name) => (
            <span
              key={name}
              className="font-display text-xl text-text-muted/60 transition-colors hover:text-gold md:text-2xl"
            >
              {name}
            </span>
          ))}
        </div>

        {/* Mobile marquee */}
        <div className="marquee-mask mt-12 overflow-hidden md:hidden">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
            {[...PRESS, ...PRESS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display text-xl text-text-muted/60"
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-20 flex justify-center">
          <PullQuote
            quote="Building for the 63 million Indian businesses Silicon Valley forgot."
            attribution="On the SaaS Universe positioning"
            align="center"
          />
        </div>
      </div>
    </section>
  );
}
