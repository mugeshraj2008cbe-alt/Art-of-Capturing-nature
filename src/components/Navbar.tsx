"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      const scrollPos = window.scrollY + 220;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/15 bg-midnight/85 py-3.5 backdrop-blur-xl"
            : "bg-gradient-to-b from-midnight/80 via-midnight/35 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            aria-label={SITE.brandName}
          >
            <span className="flex h-8 w-8 items-center justify-center border border-gold/45 font-serif text-xs tracking-[0.14em] text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/10">
              {SITE.shortName}
            </span>
            <span className="hidden font-serif text-sm tracking-[0.26em] text-ivory transition-colors duration-300 group-hover:text-gold sm:inline-block lg:text-[15px]">
              {SITE.brandName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 ${
                    isActive ? "text-gold" : "text-ivory/75 hover:text-ivory"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Art of Capturing Nature on Instagram"
              data-cursor="OPEN"
              className="hidden items-center gap-2 border border-gold/35 px-4 py-2 text-[10px] font-medium tracking-[0.22em] text-gold uppercase transition-all duration-300 hover:border-gold hover:bg-gold hover:text-midnight sm:inline-flex"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Instagram</span>
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-midnight/98 px-7 pt-28 pb-12 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.45 }}
                  className={`font-serif text-4xl tracking-[0.06em] transition-colors ${
                    activeHash === link.href
                      ? "text-gold"
                      : "text-ivory/85 hover:text-gold"
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 }}
              className="border-t border-gold/20 pt-6"
            >
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 border border-gold/60 bg-gold/10 px-6 py-4 text-xs font-medium tracking-[0.24em] text-gold uppercase transition-colors hover:bg-gold hover:text-midnight"
              >
                <Instagram className="h-4 w-4" />
                <span>Follow {SITE.instagramHandle}</span>
              </a>
              <p className="mt-4 text-center text-[11px] tracking-[0.16em] text-muted">
                {SITE.brandName}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
