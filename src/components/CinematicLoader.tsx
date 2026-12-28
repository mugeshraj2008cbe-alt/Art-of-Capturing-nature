"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/site";

export default function CinematicLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1550;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 260);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading Art of Capturing Nature"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-midnight px-6"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,180,119,0.08)_0%,transparent_60%)]" />

          {/* Minimal aperture / shutter monogram */}
          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-8 flex h-20 w-20 items-center justify-center"
          >
            <svg
              viewBox="0 0 80 80"
              className="h-full w-full text-gold"
              fill="none"
              aria-hidden="true"
            >
              <motion.circle
                cx="40"
                cy="40"
                r="36"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeOpacity="0.45"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.rect
                x="24"
                y="24"
                width="32"
                height="32"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeOpacity="0.7"
                transform="rotate(45 40 40)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.12, ease: "easeInOut" }}
              />
            </svg>
            <span className="absolute font-serif text-lg tracking-[0.22em] text-ivory">
              {SITE.shortName}
            </span>
          </motion.div>

          {/* Animated brand title reveal */}
          <div className="overflow-hidden text-center">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-xl tracking-[0.3em] text-ivory sm:text-2xl md:text-3xl"
            >
              {SITE.brandName}
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-3 text-[11px] tracking-[0.32em] text-gold/85 uppercase"
          >
            Fine Nature Photography
          </motion.p>

          {/* Minimal champagne gold progress bar */}
          <div className="mt-10 h-px w-52 overflow-hidden bg-ivory/15">
            <motion.div
              className="h-full bg-gold"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="mt-3 font-sans text-[10px] tracking-[0.28em] text-muted tabular-nums">
            {String(progress).padStart(3, "0")}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
