"use client";

import { motion } from "framer-motion";
import { Aperture, Eye, Sparkles } from "lucide-react";
import { PHOTOS, PhotoItem } from "@/data/photos";
import { SITE } from "@/lib/site";

interface AboutSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

const PILLARS = [
  {
    icon: Eye,
    title: "Patient Observation",
    text: "Great photographs are discovered by slowing down—watching how mist softens a forest, how dawn transforms a petal, or how shadows frame stillness.",
  },
  {
    icon: Aperture,
    title: "Honest Light",
    text: "Every frame stays faithful to the atmosphere of the moment, letting natural contrast, subtle warmth, and raw organic texture lead the visual story.",
  },
  {
    icon: Sparkles,
    title: "Timeless Composition",
    text: "Simple subjects elevated through intentional framing—preserving the unhurried poetry of the natural world beyond fleeting trends.",
  },
];

export default function AboutSection({ onSelectPhoto }: AboutSectionProps) {
  const aboutPhoto =
    PHOTOS.find((p) => p.slug === "morning-dew-meadow-grass") ?? PHOTOS[0];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-gold/10 bg-midnight py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-gold/[0.04] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 border border-gold/20"
              />
              <button
                type="button"
                onClick={() => onSelectPhoto(aboutPhoto)}
                data-cursor="VIEW"
                className="group relative block w-full overflow-hidden border border-gold/35 bg-charcoal shadow-[0_32px_70px_-22px_rgba(0,0,0,0.95)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={aboutPhoto.src}
                  alt={aboutPhoto.title}
                  width={aboutPhoto.width}
                  height={aboutPhoto.height}
                  loading="lazy"
                  className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </button>
              <div className="mt-4 flex items-center justify-between text-[10px] tracking-[0.24em] text-muted uppercase">
                <span>Original Archive Plate</span>
                <span className="text-gold">{aboutPhoto.category}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-gold/65" />
              <span className="text-[10px] font-medium tracking-[0.34em] text-gold uppercase">
                About The Brand
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-[1.08] font-light text-ivory sm:text-5xl lg:text-[3.4rem]">
              Seeing The World Through{" "}
              <span className="italic text-gold-soft">A Different Lens.</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-ivory/75">
              <strong className="font-medium text-ivory">{SITE.brandName}</strong>{" "}
              is a visual storytelling portfolio dedicated to preserving quiet,
              unscripted beauty across landscapes, wildlife, birds, macro worlds,
              and creative natural studies.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/65 sm:text-[15px]">
              Rather than staging perfection, this collection celebrates real
              weather, fragile details, and fleeting light—inviting viewers to
              pause long enough to notice what usually passes unseen.
            </p>

            {/* Creator, Studio & Location Details */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-gold/15 py-6 sm:grid-cols-3">
              <div>
                <p className="text-[9px] tracking-[0.26em] text-gold/80 uppercase">
                  Creator
                </p>
                <p className="mt-1 text-sm text-ivory/90">
                  {SITE.photographerPlaceholder}
                </p>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.26em] text-gold/80 uppercase">
                  Studio
                </p>
                <p className="mt-1 text-sm text-ivory/90">
                  {SITE.studioName}
                </p>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.26em] text-gold/80 uppercase">
                  Based In
                </p>
                <p className="mt-1 text-sm text-ivory/90">
                  {SITE.locationPlaceholder}
                </p>
              </div>
            </div>

            {/* Three Philosophy Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="group">
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center border border-gold/30 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/10">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-serif text-xl text-ivory">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ivory/62">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
