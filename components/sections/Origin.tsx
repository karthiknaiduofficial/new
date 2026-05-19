"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function Origin() {
  return (
    <section
      id="story"
      className="relative bg-bg-alt px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40"
    >
      <div className="mx-auto grid max-w-8xl gap-16 lg:grid-cols-2">
        {/* Left column */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="relative"
        >
          {/* Roman numeral watermark */}
          <span
            aria-hidden
            className="absolute -top-12 left-0 select-none font-display text-[280px] font-light leading-none text-gold/[0.06] md:text-[400px]"
          >
            IX
          </span>

          <div className="relative">
            <motion.div variants={fadeUp}>
              <SectionLabel>The Origin</SectionLabel>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="display-section mt-6 text-text-primary"
            >
              A law degree.
              <br />
              And the clearest sign
              <br />
              I was going{" "}
              <span className="font-display italic font-light text-gold">
                somewhere
                <br />
                else entirely.
              </span>
            </motion.h2>

            {/* Diagonal accent line */}
            <div
              aria-hidden
              className="mt-12 hidden h-px w-2/3 origin-left rotate-[-8deg] bg-gold/40 lg:block"
            />
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="space-y-6 text-[16px] leading-[1.85] text-text-muted"
        >
          <motion.p variants={fadeUp}>
            I graduated with a law degree. Sat in a courtroom long enough to
            understand: arguments about precedent were not going to be my
            life's work.
          </motion.p>
          <motion.p variants={fadeUp}>
            What I wanted was simpler – and harder. I wanted to make it so
            that any business owner in India, regardless of technical skill,
            budget, or city, could access the exact same quality of software
            that a funded startup or Fortune 500 uses every day.
          </motion.p>
          <motion.p variants={fadeUp} className="text-text-primary">
            Not a watered-down version. The real thing.
          </motion.p>
          <motion.p variants={fadeUp}>
            That was nine years ago. No technical co-founder. No venture
            capital. No SaaS network. Just a very clear picture of a problem
            nobody seemed interested in solving – and the stubbornness to keep
            going.
          </motion.p>
          <motion.p variants={fadeUp}>
            The first years were ugly. Products that didn't work. Customers
            who churned. Revenue that didn't exist. Every mistake a first-time
            founder makes – I made it, usually twice.
          </motion.p>
          <motion.p variants={fadeUp}>
            But what I learned in those years is what no MBA teaches: the
            Indian business owner doesn't need more features. They need fewer
            decisions. Not a dashboard with 47 metrics. A system that does the
            work while they sleep.
          </motion.p>
          <motion.p variants={fadeUp} className="text-text-primary">
            That single insight changed everything.
          </motion.p>

          {/* Stat counters */}
          <motion.div
            variants={fadeUp}
            className="mt-10 grid grid-cols-3 gap-6 border-t border-border-subtle pt-10"
          >
            <div>
              <div className="display-number text-4xl text-gold md:text-5xl">
                <AnimatedCounter value={9} suffix="+" />
              </div>
              <div className="mt-2 text-[11px] uppercase tracking-label text-text-muted">
                Years Building
              </div>
            </div>
            <div>
              <div className="display-number text-4xl text-gold md:text-5xl">
                <AnimatedCounter value={2} />
              </div>
              <div className="mt-2 text-[11px] uppercase tracking-label text-text-muted">
                Businesses
              </div>
            </div>
            <div>
              <div className="display-number text-4xl text-gold md:text-5xl">
                <AnimatedCounter value={1} />
              </div>
              <div className="mt-2 text-[11px] uppercase tracking-label text-text-muted">
                Clear Mission
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
