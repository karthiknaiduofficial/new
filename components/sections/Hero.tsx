"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { fadeUp, stagger, staggerSlow } from "@/lib/animations";

const chips = [
  { value: "8,000+", label: "Businesses" },
  { value: "$1M+", label: "Year One" },
  { value: "0", label: "VC Funding" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="noise-overlay relative flex min-h-screen items-center overflow-hidden px-6 pt-32 pb-16 md:px-16 lg:px-28"
    >
      {/* Background radial */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 20% 40%, rgba(201,168,76,0.08) 0%, transparent 55%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-8xl gap-16 lg:grid-cols-5 lg:items-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerSlow}
          className="lg:col-span-3"
        >
          <motion.div variants={fadeUp}>
            <span className="section-label">
              Founder · Operator · Builder
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="display-hero mt-8 text-text-primary"
          >
            <span className="block font-light">Karthik</span>
            <span className="block font-semibold">Naidu</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-xl text-[17px] leading-relaxed text-text-muted md:text-lg"
          >
            I build software that turns ordinary business owners into SaaS
            companies. 8,000+ businesses. $1M+ year one. Zero VC funding.
            Built from Bangalore.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#businesses"
              className="inline-flex items-center justify-center bg-gold px-7 py-4 text-[11px] font-medium uppercase tracking-label text-bg-primary transition-colors hover:bg-gold-light"
            >
              See What I'm Building
            </Link>
            <Link
              href="#connect"
              className="inline-flex items-center justify-center border border-gold px-7 py-4 text-[11px] font-medium uppercase tracking-label text-gold transition-colors hover:bg-gold hover:text-bg-primary"
            >
              Get in Touch
            </Link>
          </motion.div>
        </motion.div>

        {/* Right column visual */}
        <div className="relative lg:col-span-2">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            {/* concentric circles */}
            <div
              aria-hidden
              className="absolute inset-0 animate-slow-pulse rounded-full border border-gold/15"
            />
            <div
              aria-hidden
              className="absolute inset-[12%] animate-slow-pulse rounded-full border border-gold/10"
              style={{ animationDelay: "1.5s" }}
            />
            <div
              aria-hidden
              className="absolute inset-[28%] rounded-full border border-gold/20"
            />

            {/* Floating chips */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="absolute inset-0"
            >
              <motion.div
                variants={fadeUp}
                className="absolute left-0 top-6 flex items-center gap-2 border border-gold/40 bg-bg-card px-4 py-2.5 text-[13px] text-text-primary backdrop-blur"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {chips[0].value}{" "}
                <span className="text-text-muted">{chips[0].label}</span>
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="absolute right-0 top-1/2 flex items-center gap-2 border border-gold/40 bg-bg-card px-4 py-2.5 text-[13px] text-text-primary backdrop-blur"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {chips[1].value}{" "}
                <span className="text-text-muted">{chips[1].label}</span>
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="absolute bottom-6 left-8 flex items-center gap-2 border border-gold/40 bg-bg-card px-4 py-2.5 text-[13px] text-text-primary backdrop-blur"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {chips[2].value}{" "}
                <span className="text-text-muted">{chips[2].label}</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-text-muted"
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
