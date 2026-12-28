"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import {
  PHOTO_CATEGORIES,
  PhotoCategory,
  PhotoItem,
  PHOTOS,
} from "@/data/photos";

interface PortfolioSectionProps {
  onSelectPhoto: (photo: PhotoItem, list: PhotoItem[]) => void;
}

type FilterValue = "All" | PhotoCategory;

export default function PortfolioSection({
  onSelectPhoto,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");

  const categories: FilterValue[] = useMemo(() => {
    const present = PHOTO_CATEGORIES.filter((cat) =>
      PHOTOS.some((p) => p.category === cat)
    );
    return ["All", ...present];
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return PHOTOS;
    return PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-gold/10 bg-surface py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-gold/65" />
              <span className="text-[10px] font-medium tracking-[0.34em] text-gold uppercase">
                Complete Archive
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light text-ivory sm:text-5xl lg:text-6xl">
              Photography <span className="italic text-gold-soft">Portfolio</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ivory/65">
            All {PHOTOS.length} original photographs presented in their true
            proportions—uncompressed, uncropped, and arranged by visual mood.
          </p>
        </motion.div>

        {/* Category Filters (only categories matching uploaded photographs) */}
        <div
          role="tablist"
          aria-label="Filter photography by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-gold/15 pb-6"
        >
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? PHOTOS.length
                : PHOTOS.filter((p) => p.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 text-[10px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 sm:px-5 ${
                  isActive
                    ? "text-midnight"
                    : "text-ivory/70 hover:text-gold"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 bg-gold"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{cat}</span>
                  <span
                    className={`text-[9px] tabular-nums ${
                      isActive ? "text-midnight/75" : "text-muted"
                    }`}
                  >
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* True aspect-ratio Masonry Gallery */}
        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, idx) => (
              <motion.article
                key={photo.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.025, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mb-6 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(photo, filteredPhotos)}
                  data-cursor="VIEW"
                  aria-label={`Open ${photo.title}`}
                  className="group relative block w-full overflow-hidden border border-gold/15 bg-charcoal text-left shadow-[0_24px_55px_-22px_rgba(0,0,0,0.9)] transition-all duration-500 hover:border-gold/70 hover:shadow-[0_30px_65px_-16px_rgba(0,0,0,0.95),0_0_26px_rgba(212,180,119,0.16)]"
                >
                  {/* Using intrinsic width/height with h-auto preserves 100% original aspect ratio */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.title}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />

                  {/* Subtle hover overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/92 via-midnight/20 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9px] font-medium tracking-[0.26em] text-gold uppercase">
                          {photo.category}
                        </p>
                        <h3 className="mt-0.5 truncate font-serif text-lg text-ivory">
                          {photo.title}
                        </h3>
                      </div>
                      <Maximize2 className="h-3.5 w-3.5 shrink-0 text-gold" />
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
