"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { PhotoItem } from "@/data/photos";
import { SITE } from "@/lib/site";

interface ImageLightboxProps {
  photo: PhotoItem | null;
  photos: PhotoItem[];
  onClose: () => void;
  onChange: (photo: PhotoItem) => void;
}

export default function ImageLightbox({
  photo,
  photos,
  onClose,
  onChange,
}: ImageLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || zoomed) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    if (dx > 60) goPrev();
    else if (dx < -60) goNext();
    touchStartX.current = null;
  };

  const currentIdx = photo ? photos.findIndex((p) => p.id === photo.id) : -1;

  const goPrev = () => {
    if (currentIdx === -1) return;
    setZoomed(false);
    const nextIdx = (currentIdx - 1 + photos.length) % photos.length;
    onChange(photos[nextIdx]);
  };

  const goNext = () => {
    if (currentIdx === -1) return;
    setZoomed(false);
    const nextIdx = (currentIdx + 1) % photos.length;
    onChange(photos[nextIdx]);
  };

  useEffect(() => {
    if (!photo) return;
    setZoomed(false);
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photo?.id]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex flex-col bg-midnight/96 backdrop-blur-2xl"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between border-b border-gold/15 px-5 py-4 sm:px-8"
          >
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-medium tracking-[0.28em] text-gold uppercase">
                {photo.category}
              </span>
              <span className="text-[10px] tracking-[0.2em] text-muted tabular-nums">
                {String(currentIdx + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="inline-flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                {zoomed ? (
                  <ZoomOut className="h-4 w-4" />
                ) : (
                  <ZoomIn className="h-4 w-4" />
                )}
              </button>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Inquire on Instagram"
                className="hidden items-center gap-2 border border-gold/40 px-3.5 py-2 text-[10px] tracking-[0.22em] text-gold uppercase transition-colors hover:bg-gold hover:text-midnight sm:inline-flex"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Enquire</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close viewer"
                className="inline-flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/85 transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center image display preserving exact intrinsic aspect ratio */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-gold/30 bg-midnight/75 text-gold transition-colors hover:bg-gold hover:text-midnight sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: zoomed ? 1.55 : 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => {
                e.stopPropagation();
                setZoomed((z) => !z);
              }}
              className={`relative flex max-h-[70vh] max-w-[90vw] items-center justify-center ${
                zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.title}
                width={photo.width}
                height={photo.height}
                className="max-h-[70vh] w-auto max-w-full border border-gold/25 object-contain shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
              />
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-gold/30 bg-midnight/75 text-gold transition-colors hover:bg-gold hover:text-midnight sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption & metadata bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="border-t border-gold/15 bg-charcoal/50 px-5 py-4 sm:px-8"
          >
            <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-xl text-ivory sm:text-2xl">
                  {photo.title}
                </h3>
                <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-ivory/65 sm:text-sm">
                  {photo.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4 text-[10px] tracking-[0.22em] text-muted uppercase">
                <span>{photo.mood}</span>
                <span className="text-gold/75 tabular-nums">
                  {photo.width} × {photo.height}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
