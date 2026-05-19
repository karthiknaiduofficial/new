"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";

interface PullQuoteProps {
  quote: string;
  attribution?: string;
  align?: "left" | "center" | "right";
  tone?: "neutral" | "gold";
}

export function PullQuote({
  quote,
  attribution,
  align = "center",
  tone = "neutral",
}: PullQuoteProps) {
  const alignClass =
    align === "center"
      ? "text-center mx-auto"
      : align === "right"
      ? "text-right ml-auto"
      : "text-left";

  return (
    <motion.figure
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`relative max-w-3xl ${alignClass}`}
    >
      {align === "center" && (
        <>
          <span
            aria-hidden
            className="absolute left-0 top-1/2 hidden h-px w-16 -translate-y-1/2 bg-gold/40 md:block"
          />
          <span
            aria-hidden
            className="absolute right-0 top-1/2 hidden h-px w-16 -translate-y-1/2 bg-gold/40 md:block"
          />
        </>
      )}
      <blockquote
        className={`font-display italic font-light text-2xl leading-snug md:text-4xl ${
          tone === "gold" ? "text-gold" : "text-text-primary"
        }`}
      >
        <span aria-hidden className="text-gold/30 mr-1">
          “
        </span>
        {quote}
        <span aria-hidden className="text-gold/30 ml-1">
          ”
        </span>
      </blockquote>
      {attribution && (
        <figcaption className="mt-5 text-xs uppercase tracking-label text-text-muted">
          — {attribution}
        </figcaption>
      )}
    </motion.figure>
  );
}
