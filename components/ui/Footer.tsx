import Link from "next/link";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-alt px-6 py-20 md:px-16 lg:px-28">
      <div className="mx-auto max-w-8xl">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link
              href="/#home"
              className="font-display text-2xl tracking-tightest"
            >
              <span className="font-normal text-text-primary">Karthik </span>
              <span className="font-light text-gold">Naidu</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted">
              Building the infrastructure for India's next million software
              businesses.
            </p>
            <div className="mt-6 flex gap-4 text-text-muted">
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-gold"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={SITE.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="transition-colors hover:text-gold"
              >
                <Twitter size={18} />
              </a>
              <a
                href={SITE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-gold"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="section-label">Businesses</h3>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={SITE.saasUniverseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-primary transition-colors hover:text-gold"
                >
                  SaaS Universe →
                </a>
              </li>
              <li>
                <a
                  href={SITE.whitePetalsUrl}
                  className="text-text-primary transition-colors hover:text-gold"
                >
                  White Petals Preschool →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="section-label">Navigate</h3>
            <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
              {["Story", "Businesses", "Thinking", "Speaking", "Media", "Connect"].map(
                (label) => {
                  const href = label === "Media" ? "/media" : `/#${label.toLowerCase()}`;
                  return (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-text-muted transition-colors hover:text-gold"
                      >
                        {label}
                      </Link>
                    </li>
                  );
                },
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-border-subtle pt-8 text-xs text-text-muted">
          © 2026 Karthik Naidu · Bangalore, India · Built without VC funding
        </div>
      </div>
    </footer>
  );
}
