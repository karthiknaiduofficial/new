"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PullQuote } from "@/components/ui/PullQuote";
import { SAAS_FEATURES } from "@/lib/constants";

export function SaaSUniverse() {
  return (
    <section
      id="businesses"
      className="relative bg-bg-primary px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40"
    >
      <div className="mx-auto max-w-8xl">
        {/* Part A — Opening */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={fadeUp} className="flex justify-center">
            <SectionLabel>The Flagship · saasuniverse.io</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="display-section mt-6 text-text-primary"
          >
            SaaS Universe isn't a tool.
            <br />
            <span className="font-display italic font-light text-gold">
              It's a business in a box.
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-2xl text-[16px] leading-[1.85] text-text-muted"
          >
            Most SaaS companies sell software. I sell the ability to start a
            software company. Any agency, marketer, or coach can white-label
            the entire platform, brand it as their own, and go to market as a
            software business – without writing a single line of code.
          </motion.p>
        </motion.div>

        {/* Part B — Two-column feature breakdown */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="mt-24 grid gap-10 lg:grid-cols-2"
        >
          {/* Who it's for */}
          <motion.div
            variants={fadeUp}
            className="relative border-l-2 border-gold bg-bg-card px-8 py-10"
          >
            <h3 className="section-label">Who it's for</h3>
            <p className="mt-6 text-[16px] leading-[1.85] text-text-muted">
              This is built for one person. The agency owner doing{" "}
              <span className="text-text-primary">₹10L to ₹5Cr a year</span>,
              tired of stitching together six tools. The coach whose content is
              worth more than their pricing reflects. The digital marketer who
              wants a recurring software revenue line without building software.
            </p>
          </motion.div>

          {/* What's inside */}
          <motion.div variants={fadeUp}>
            <h3 className="section-label">What's inside</h3>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SAAS_FEATURES.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 border border-border-subtle bg-bg-card px-4 py-3 text-[13px] text-text-primary transition-colors hover:border-gold/40"
                >
                  <span className="h-1.5 w-1.5 flex-none rounded-full bg-gold" />
                  {feature}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Part C — Pull quote */}
        <div className="mt-32 flex justify-center">
          <PullQuote
            quote="If it needs a manual, it's not finished yet."
            attribution="Karthik Naidu"
            align="center"
          />
        </div>

        {/* Part D — Proof bar */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="mt-24 grid gap-12 border-y border-border-subtle py-16 sm:grid-cols-3"
        >
          {[
            { value: "$1M+", label: "Year One Revenue" },
            { value: "8,000+", label: "Businesses on Platform" },
            { value: "300+", label: "White-Label Agencies" },
          ].map((stat) => (
            <motion.div
              variants={fadeUp}
              key={stat.label}
              className="text-center"
            >
              <div className="display-number text-5xl text-gold md:text-6xl">
                {stat.value}
              </div>
              <div className="mt-3 text-[11px] uppercase tracking-label text-text-muted">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
