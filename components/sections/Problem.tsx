"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Problem() {
  return (
    <section className="relative px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="relative"
        >
          {/* Right side gold rule */}
          <div
            aria-hidden
            className="absolute -right-8 top-12 hidden h-3/5 w-px md:block"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(201,168,76,0.6), transparent)",
            }}
          />

          <motion.div variants={fadeUp}>
            <SectionLabel>The Problem</SectionLabel>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="display-section mt-6 text-text-primary"
          >
            Here's what nobody in Indian tech
            <br />
            will say out loud.
          </motion.h2>

          <div className="mt-10 space-y-6 text-[16px] leading-[1.85] text-text-muted">
            <motion.p variants={fadeUp}>
              India has{" "}
              <span className="text-text-primary">63 million small businesses</span>.
              Ninety percent of them run on WhatsApp forwards, Excel files, and
              hope.
            </motion.p>

            <motion.p variants={fadeUp}>
              Not because they're unsophisticated. Not because they don't want
              better tools. Because every piece of software built for them was
              actually built for someone else – and translated into Hindi as an
              afterthought.
            </motion.p>

            <motion.p variants={fadeUp}>
              The CRMs are designed for{" "}
              <span className="text-text-primary">
                American sales teams with 200-person pipelines
              </span>
              . The automation platforms need a developer just to send a
              follow-up email. The marketing tools assume you have a dedicated
              growth team.
            </motion.p>

            <motion.p variants={fadeUp}>
              So the coaching business in Pune sticks with spreadsheets. The
              agency in Jaipur hires three extra people to do what one
              automation should handle. The consultant in Coimbatore spends four
              hours a day on manual follow-ups.
            </motion.p>

            <motion.p variants={fadeUp}>
              The software was never the problem.{" "}
              <span className="text-text-primary">
                The assumption about the user was.
              </span>
            </motion.p>

            <motion.p variants={fadeUp} className="text-text-primary">
              I built SaaS Universe to fix that assumption entirely.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
