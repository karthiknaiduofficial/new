"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Vision() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40">
      {/* India watermark */}
      <svg
        aria-hidden
        viewBox="0 0 200 220"
        className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[600px] -translate-y-1/2 translate-x-1/4 text-gold opacity-[0.04]"
        fill="currentColor"
      >
        <path d="M93,2 C107,3 121,11 132,22 C141,30 149,40 154,52 C158,62 158,73 162,84 C166,95 173,104 175,116 C178,128 175,141 169,151 C163,162 153,170 145,180 C137,189 130,200 119,205 C108,210 96,209 84,206 C73,203 62,199 54,191 C46,183 41,172 37,162 C32,151 28,140 27,128 C26,116 28,103 33,92 C39,82 47,73 51,62 C56,51 56,39 62,29 C68,20 79,11 88,5 Z" />
      </svg>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={stagger}
        className="mx-auto max-w-3xl"
      >
        <motion.div variants={fadeUp} className="flex justify-center">
          <SectionLabel>The Vision</SectionLabel>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="mt-8 text-center font-display text-[clamp(28px,4.5vw,52px)] font-light italic leading-[1.15] tracking-tightest text-text-primary"
        >
          The next million software businesses won't come from Silicon Valley.
          They'll come from{" "}
          <span className="not-italic font-normal text-gold">Tier 2 India.</span>
        </motion.h2>

        <div className="mt-16 space-y-6 text-[16px] leading-[1.85] text-text-muted">
          <motion.p variants={fadeUp}>
            A coaching business in{" "}
            <span className="text-text-primary">Indore</span> will white-label
            SaaS Universe, add their own AI agents, and sell software to other
            coaches in their niche – creating a micro-SaaS company without ever
            hiring a developer.
          </motion.p>
          <motion.p variants={fadeUp}>
            An agency in{" "}
            <span className="text-text-primary">Ahmedabad</span> will replace
            six subscriptions with one platform, cut operational costs by 40%,
            and use the savings to hire two more people.
          </motion.p>
          <motion.p variants={fadeUp}>
            A digital marketer in{" "}
            <span className="text-text-primary">Kochi</span> will build a ₹50
            lakh ARR software business on our infrastructure – and their
            customers will never know they didn't build it from scratch.
          </motion.p>
          <motion.p variants={fadeUp}>
            This is what I'm building toward. Not one big SaaS company. A
            thousand small ones. Ten thousand. Eventually, a hundred thousand.
          </motion.p>
          <motion.p variants={fadeUp}>
            Every one running on Indian infrastructure. Every one serving Indian
            businesses. Every one creating jobs and revenue in cities the tech
            industry has historically ignored.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-[18px] leading-[1.7] text-gold"
          >
            SaaS Universe isn't my product.
            <br />
            It's the platform that makes other people's products possible.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
