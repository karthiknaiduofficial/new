"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.filter((l) => l.href.startsWith("#")).map(
      (l) => l.id,
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [open]);

  const Logo = (
    <Link
      href="/#home"
      className="font-display text-2xl tracking-tightest"
      onClick={() => setOpen(false)}
    >
      <span className="font-normal text-text-primary">Karthik </span>
      <span className="font-light text-gold">Naidu</span>
    </Link>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bg-primary/90 backdrop-blur-xl border-b border-border-subtle"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-8xl items-center justify-between px-6 py-5 md:px-16 lg:px-28">
          {Logo}

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = link.href.startsWith("#")
                ? active === link.id
                : false;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[11px] font-medium uppercase tracking-label transition-colors ${
                    isActive
                      ? "text-gold"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="#connect"
              className="inline-flex items-center border border-gold px-5 py-2.5 text-[11px] font-medium uppercase tracking-label text-gold transition-colors hover:bg-gold hover:text-bg-primary"
            >
              Let's Talk
            </Link>
          </div>

          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="lg:hidden text-text-primary"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] bg-bg-primary transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          {Logo}
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="text-text-primary"
          >
            <X size={24} />
          </button>
        </div>
        <nav className="mt-12 flex flex-col items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-4xl text-text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#connect"
            onClick={() => setOpen(false)}
            className="mt-6 bg-gold px-8 py-4 text-[11px] font-medium uppercase tracking-label text-bg-primary"
          >
            Let's Talk
          </Link>
        </nav>
      </div>
    </>
  );
}
