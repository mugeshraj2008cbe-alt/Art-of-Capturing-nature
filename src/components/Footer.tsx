"use client";

import { motion } from "framer-motion";
import { ArrowUp, Instagram } from "lucide-react";
import { SITE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-midnight pt-20 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(212,180,119,0.09)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top row links */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-gold/15 pb-12 sm:flex-row sm:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-[11px] font-medium tracking-[0.22em] text-ivory/75 uppercase sm:gap-8"
          >
            <a href="#home" className="transition-colors hover:text-gold">
              Home
            </a>
            <a href="#portfolio" className="transition-colors hover:text-gold">
              Portfolio
            </a>
            <a href="#about" className="transition-colors hover:text-gold">
              About
            </a>
            <a href="#contact" className="transition-colors hover:text-gold">
              Contact
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gold transition-colors hover:text-gold-soft"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Instagram</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 border border-gold/30 px-4 py-2.5 text-[10px] tracking-[0.24em] text-gold uppercase transition-all hover:border-gold hover:bg-gold hover:text-midnight"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Oversized cinematic brand typography */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="my-12 overflow-hidden text-center sm:my-16"
        >
          <p className="font-serif text-[clamp(2.3rem,7.8vw,6.8rem)] leading-[0.94] font-light tracking-[0.06em] text-transparent bg-clip-text bg-gradient-to-b from-ivory via-ivory/90 to-gold/55 uppercase select-none">
            {SITE.brandName}
          </p>
          <div className="mx-auto mt-6 h-px w-40 gold-rule animate-gold-pulse" />
        </motion.div>

        {/* Copyright bar */}
        <div className="flex flex-col items-center justify-between gap-3 text-[10px] tracking-[0.2em] text-muted uppercase sm:flex-row">
          <p>
            © {year} {SITE.brandName}. All original photographs reserved.
          </p>
          <p className="text-gold/75">Fine Nature & Visual Storytelling</p>
        </div>
      </div>
    </footer>
  );
}
