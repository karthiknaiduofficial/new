"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ESSAYS } from "@/lib/constants";

export function Thinking() {
  return (
    <section
      id="thinking"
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
            <SectionLabel>The Thinking</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="display-section mt-6 text-text-primary"
          >
            Ideas worth reading.
            <br />
            <span className="font-display italic font-light text-gold">
              Not content for content's sake.
            </span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="mt-16 grid gap-6 md:gap-8 lg:grid-cols-3"
        >
          {ESSAYS.map((essay) => (
            <motion.article variants={fadeUp} key={essay.slug}>
              <Link
                href={`/thinking#${essay.slug}`}
                className="group relative flex h-full flex-col border border-border-subtle bg-bg-card p-8 transition-all hover:border-gold/40 hover:bg-bg-card/80"
              >
                <div className="text-[10px] uppercase tracking-label text-gold">
                  {essay.tag}
                </div>
                <h3 className="mt-5 flex-1 font-display text-2xl leading-tight text-text-primary md:text-[26px]">
                  {essay.title}
                </h3>
                <div className="mt-8 flex items-center justify-between text-[12px] text-text-muted">
                  <span>{essay.readTime}</span>
                  <ArrowRight
                    size={16}
                    className="text-gold transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mt-12 flex justify-center"
        >
          <Link
            href="/thinking"
            className="text-[12px] uppercase tracking-label text-gold transition-colors hover:text-gold-light"
          >
            Read All Essays →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
