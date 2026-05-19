"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EVENTS } from "@/lib/constants";

export function Speaking() {
  return (
    <section
      id="speaking"
      className="relative px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40"
    >
      <div className="mx-auto max-w-8xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>On Stage</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="display-section mt-6 text-text-primary"
          >
            I talk about what I build.
            <br />
            <span className="font-display italic font-light text-gold">
              And I build what I talk about.
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-[16px] leading-[1.85] text-text-muted"
          >
            Every talk, every workshop, every panel – the examples are live, the
            numbers are real, and the playbooks are the same ones I use in my
            own businesses.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="mt-16 grid gap-6 md:gap-8 lg:grid-cols-3"
        >
          {EVENTS.map((event) => (
            <motion.article
              variants={fadeUp}
              key={event.title}
              className="group relative flex flex-col border border-border-subtle bg-bg-card p-8 transition-colors hover:border-gold/40"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <div className="text-[10px] uppercase tracking-label text-gold">
                {event.badge}
              </div>
              <h3 className="mt-5 font-display text-2xl text-text-primary md:text-3xl">
                {event.title}
              </h3>
              {event.tagline && (
                <p className="mt-4 font-display text-lg italic text-text-primary">
                  "{event.tagline}"
                </p>
              )}
              <p className="mt-4 text-[14px] leading-[1.75] text-text-muted">
                {event.body}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mt-16 flex justify-center"
        >
          <Link
            href="#connect"
            className="inline-flex w-full items-center justify-center border border-gold px-8 py-4 text-[11px] font-medium uppercase tracking-label text-gold transition-colors hover:bg-gold hover:text-bg-primary sm:w-auto"
          >
            Invite Karthik to Speak
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
