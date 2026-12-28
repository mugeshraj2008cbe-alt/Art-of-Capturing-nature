"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { FEATURED_PHOTOS, PhotoItem } from "@/data/photos";

interface FeaturedShowcaseProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

export default function FeaturedShowcase({
  onSelectPhoto,
}: FeaturedShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = FEATURED_PHOTOS[activeIndex] ?? FEATURED_PHOTOS[0];

  if (!activePhoto) return null;

  return (
    <section
      id="featured"
      className="relative overflow-hidden border-t border-gold/10 bg-surface py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[520px] rounded-full bg-gold/[0.045] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-gold/15 pb-8 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-gold/65" />
              <span className="text-[10px] font-medium tracking-[0.34em] text-gold uppercase">
                Curated Selection
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light text-ivory sm:text-5xl lg:text-6xl">
              Featured <span className="italic text-gold-soft">Works</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/65">
            Select any frame below to bring it into focus. Every featured slot
            can be swapped effortlessly inside the gallery catalog.
          </p>
        </motion.div>

        {/* Main featured asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Large active plate */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(activePhoto)}
                  data-cursor="VIEW"
                  className="group relative flex w-full items-center justify-center overflow-hidden border border-gold/25 bg-midnight p-3 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.95)] transition-colors duration-500 hover:border-gold/70 sm:p-5"
                >
                  <div className="relative flex max-h-[620px] w-full items-center justify-center overflow-hidden bg-midnight">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.title}
                      width={activePhoto.width}
                      height={activePhoto.height}
                      className="max-h-[580px] w-auto max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                  <span className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center border border-gold/45 bg-midnight/80 text-gold opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.28em] text-gold uppercase">
                      Plate {String(activeIndex + 1).padStart(2, "0")} —{" "}
                      {activePhoto.category}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl text-ivory sm:text-4xl">
                      {activePhoto.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-ivory/68">
                      {activePhoto.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] tracking-[0.24em] text-muted uppercase">
                    {activePhoto.mood}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Smaller supporting thumbnails column */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-2">
            {FEATURED_PHOTOS.map((photo, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="OPEN"
                  className={`group flex flex-col items-start text-left transition-all duration-300 ${
                    isSelected ? "opacity-100" : "opacity-65 hover:opacity-95"
                  }`}
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden border bg-charcoal transition-all duration-400 ${
                      isSelected
                        ? "border-gold shadow-[0_0_24px_rgba(212,180,119,0.2)]"
                        : "border-ivory/15 group-hover:border-gold/55"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 1024px) 33vw, 220px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-2.5 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] tracking-[0.24em] text-gold/85 uppercase">
                        {photo.category}
                      </span>
                      <span className="text-[9px] text-muted tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="truncate font-serif text-sm text-ivory">
                      {photo.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
