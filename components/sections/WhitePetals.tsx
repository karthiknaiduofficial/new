"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function WhitePetals() {
  return (
    <section className="relative bg-bg-alt px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40">
      <div className="mx-auto grid max-w-8xl gap-16 lg:grid-cols-2 lg:items-center">
        {/* Image placeholder */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="order-2 lg:order-1"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-border-subtle bg-bg-card">
            {/* Decorative pattern */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(201,168,76,0.4) 1px, transparent 0)",
                backgroundSize: "32px 32px",
              }}
            />
            {/* Soft radial glow */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, rgba(201,168,76,0.12) 0%, transparent 60%)",
              }}
            />

            {/* Center content */}
            <div className="relative flex h-full flex-col items-center justify-center text-center">
              <div className="font-display text-[140px] font-light leading-none tracking-tightest text-gold/90 md:text-[180px]">
                WP
              </div>
              <div className="mt-6 text-[11px] uppercase tracking-label text-text-muted">
                White Petals · Preschool
              </div>
              <div className="mt-2 text-sm text-text-primary">
                Karnataka, India
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute left-6 top-6 h-6 w-6 border-l border-t border-gold/40" />
            <div className="absolute right-6 top-6 h-6 w-6 border-r border-t border-gold/40" />
            <div className="absolute bottom-6 left-6 h-6 w-6 border-b border-l border-gold/40" />
            <div className="absolute bottom-6 right-6 h-6 w-6 border-b border-r border-gold/40" />
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="order-1 lg:order-2"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>The Other Business · White Petals Preschool</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="display-section mt-6 text-text-primary"
          >
            I also run a chain
            <br />
            of preschools.
            <br />
            <span className="font-display italic font-light text-gold">
              And it's not
              <br />
              a side project.
            </span>
          </motion.h2>

          <div className="mt-8 space-y-5 text-[16px] leading-[1.85] text-text-muted">
            <motion.p variants={fadeUp}>
              People always look confused when I say this. "You run a SaaS
              company and a preschool chain?"
            </motion.p>
            <motion.p variants={fadeUp} className="text-text-primary">
              Yes. And they're more connected than you think.
            </motion.p>
            <motion.p variants={fadeUp}>
              White Petals is{" "}
              <span className="text-text-primary">
                14+ preschool branches across Karnataka
              </span>
              . Thousands of children. Hundreds of staff. A curriculum that gets
              updated across every branch simultaneously from a central HQ.
            </motion.p>
            <motion.p variants={fadeUp}>
              The entire operation – franchise management, curriculum delivery,
              teacher performance, student assessments, compliance, parent
              communication – runs on proprietary software. Built on the same
              technology stack as SaaS Universe.
            </motion.p>
            <motion.p variants={fadeUp}>
              Here's why that matters: when someone asks if my software works
              for real operations – I don't show a case study. I show them 14
              schools running live, every day, on technology I built.
            </motion.p>
            <motion.p variants={fadeUp} className="text-text-primary">
              White Petals is not a proof of concept. It's proof.
            </motion.p>
          </div>

          {/* Pull quote */}
          <motion.figure
            variants={fadeUp}
            className="mt-12 border-r-2 border-gold pr-6 text-right"
          >
            <blockquote className="font-display italic font-light text-2xl leading-snug text-gold md:text-3xl">
              "I don't sell systems I wouldn't bet my own businesses on. Because
              I already have."
            </blockquote>
          </motion.figure>

          {/* Detail cards */}
          <motion.div
            variants={fadeUp}
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {[
              { value: "14+", label: "Branches · Karnataka" },
              { value: "HQ-controlled", label: "Curriculum System" },
              { value: "Same stack", label: "as SaaS Universe" },
            ].map((d) => (
              <div
                key={d.label}
                className="border border-border-subtle bg-bg-card p-5"
              >
                <div className="font-display text-2xl text-gold">
                  {d.value}
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-label text-text-muted">
                  {d.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
