import type { Metadata } from "next";
import { Download, Mail } from "lucide-react";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Press Kit – Karthik Naidu",
  description:
    "Media kit, biography, photography, and press contact for Karthik Naidu, founder of SaaS Universe and White Petals.",
};

const FACTS = [
  { label: "Full name", value: "Karthik Naidu" },
  { label: "Role", value: "Founder & CEO, SaaS Universe · Founder, White Petals" },
  { label: "Based in", value: "Bangalore, India" },
  { label: "Years building", value: "9+" },
  { label: "Businesses operated", value: "2" },
  { label: "Customers on platform", value: "8,000+" },
];

const ASSETS = [
  {
    title: "Press Photos",
    body: "High-resolution photography, multiple aspect ratios and crops.",
  },
  {
    title: "Logo Pack",
    body: "SaaS Universe and White Petals logos in light, dark, and mono.",
  },
  {
    title: "Biography",
    body: "Short, medium, and long-form bios for event programs and articles.",
  },
];

export default function MediaPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen px-6 pt-40 pb-24 md:px-16 lg:px-28">
        <div className="mx-auto max-w-5xl">
          <SectionLabel>Press Kit</SectionLabel>
          <h1 className="display-section mt-6 text-text-primary">
            For journalists, editors,
            <br />
            <span className="font-display italic font-light text-gold">
              and event organisers.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.85] text-text-muted">
            Everything you need to cover the story properly. If something is
            missing, email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="text-gold hover:text-gold-light"
            >
              {SITE.email}
            </a>{" "}
            – we respond quickly.
          </p>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {/* Quick facts */}
            <div className="border border-border-subtle bg-bg-card p-8">
              <h2 className="section-label">Quick Facts</h2>
              <dl className="mt-6 divide-y divide-border-subtle">
                {FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[140px_1fr] gap-4 py-4 text-[14px]"
                  >
                    <dt className="text-text-muted">{fact.label}</dt>
                    <dd className="text-text-primary">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Press contact */}
            <div className="border border-border-subtle bg-bg-card p-8">
              <h2 className="section-label">Press Contact</h2>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-6 inline-flex items-center gap-3 font-display text-2xl text-gold hover:text-gold-light"
              >
                <Mail size={20} />
                {SITE.email}
              </a>
              <p className="mt-6 text-[14px] leading-[1.75] text-text-muted">
                For interview requests, podcast bookings, and editorial
                features. Please include your outlet, deadline, and angle in
                the first email – it speeds everything up.
              </p>
            </div>
          </div>

          {/* Downloadable assets */}
          <h2 className="section-label mt-20">Downloadable Assets</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {ASSETS.map((asset) => (
              <div
                key={asset.title}
                className="flex flex-col border border-border-subtle bg-bg-card p-6"
              >
                <h3 className="font-display text-xl text-text-primary">
                  {asset.title}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-[1.7] text-text-muted">
                  {asset.body}
                </p>
                <a
                  href={`mailto:${SITE.email}?subject=Press kit – ${asset.title}`}
                  className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-label text-gold hover:text-gold-light"
                >
                  <Download size={14} /> Request Access
                </a>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
