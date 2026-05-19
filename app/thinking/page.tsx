import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ESSAYS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Thinking – Karthik Naidu",
  description:
    "Essays on Indian SaaS, AI architecture, and building software businesses without venture capital.",
};

export default function ThinkingPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen px-6 pt-40 pb-24 md:px-16 lg:px-28">
        <div className="mx-auto max-w-5xl">
          <SectionLabel>The Thinking</SectionLabel>
          <h1 className="display-section mt-6 text-text-primary">
            Essays, not posts.
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.85] text-text-muted">
            Long-form ideas on Indian SaaS, AI architecture, bootstrapping, and
            what building for the 63 million looks like in practice. Updated
            when there's something worth saying.
          </p>

          <div className="mt-16 grid gap-6 md:gap-8 lg:grid-cols-3">
            {ESSAYS.map((essay) => (
              <article key={essay.slug}>
                <Link
                  href={`#${essay.slug}`}
                  className="group relative flex h-full flex-col border border-border-subtle bg-bg-card p-8 transition-all hover:border-gold/40"
                >
                  <div className="text-[10px] uppercase tracking-label text-gold">
                    {essay.tag}
                  </div>
                  <h2 className="mt-5 flex-1 font-display text-2xl leading-tight text-text-primary md:text-[26px]">
                    {essay.title}
                  </h2>
                  <div className="mt-8 flex items-center justify-between text-[12px] text-text-muted">
                    <span>{essay.readTime}</span>
                    <ArrowRight
                      size={16}
                      className="text-gold transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-20 text-[14px] text-text-muted">
            Full essay archive coming soon.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
