"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  Orbit,
  RotateCcw,
} from "lucide-react";
import { EXHIBITION_PHOTOS, PhotoItem } from "@/data/photos";

interface FloatingGallery3DProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

type GalleryMode = "stage" | "ring";

interface SpatialPlate {
  photo: PhotoItem;
  // Base percentage offsets inside the exhibition arena
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  baseWidth: number;
  floatSpeed: number;
  floatPhase: number;
}

const STAGE_COORDINATES = [
  { x: 0, y: -2, z: 95, rotX: 1, rotY: 0, rotZ: 0, baseWidth: 325, speed: 0.72, phase: 0.0 },
  { x: -34, y: -12, z: -20, rotX: 4, rotY: 18, rotZ: -3.5, baseWidth: 162, speed: 0.65, phase: 1.2 },
  { x: 33, y: -14, z: -10, rotX: 3, rotY: -17, rotZ: 3, baseWidth: 255, speed: 0.58, phase: 2.4 },
  { x: -24, y: 24, z: 40, rotX: -4, rotY: 13, rotZ: 2.4, baseWidth: 158, speed: 0.8, phase: 3.1 },
  { x: 25, y: 23, z: 32, rotX: -3, rotY: -12, rotZ: -2.8, baseWidth: 155, speed: 0.68, phase: 0.8 },
  { x: -45, y: 12, z: -120, rotX: 2, rotY: 24, rotZ: -5, baseWidth: 145, speed: 0.52, phase: 4.0 },
  { x: 45, y: 10, z: -115, rotX: -2, rotY: -22, rotZ: 4.2, baseWidth: 146, speed: 0.6, phase: 1.9 },
  { x: -13, y: -33, z: -145, rotX: 6, rotY: 10, rotZ: -2, baseWidth: 225, speed: 0.5, phase: 2.8 },
  { x: 16, y: -32, z: -165, rotX: 5, rotY: -12, rotZ: 2.6, baseWidth: 220, speed: 0.48, phase: 4.9 },
  { x: -2, y: 34, z: -90, rotX: -5, rotY: 2, rotZ: -1.5, baseWidth: 230, speed: 0.62, phase: 5.4 },
  { x: -40, y: -27, z: -195, rotX: 5, rotY: 20, rotZ: -4, baseWidth: 132, speed: 0.46, phase: 3.6 },
  { x: 41, y: 30, z: -170, rotX: -4, rotY: -18, rotZ: 3.5, baseWidth: 205, speed: 0.54, phase: 0.4 },
  { x: 42, y: -27, z: -190, rotX: 4, rotY: -20, rotZ: -2.2, baseWidth: 215, speed: 0.49, phase: 2.1 },
];

export default function FloatingGallery3D({
  onSelectPhoto,
}: FloatingGallery3DProps) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<GalleryMode>("stage");
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [ringIndex, setRingIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Rotation / pan offsets driven by drag and mouse parallax
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    baseRy: 0,
    baseRx: 0,
    basePx: 0,
    basePy: 0,
    moved: false,
  });

  // Gentle animation tick for sinusoidal floating motion
  const [time, setTime] = useState(0);
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    if (arenaRef.current) observer.observe(arenaRef.current);

    const start = performance.now();
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!isVisible) return;
      setTime((now - start) / 1000);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const plates: SpatialPlate[] = useMemo(() => {
    return EXHIBITION_PHOTOS.slice(0, STAGE_COORDINATES.length).map(
      (photo, idx) => {
        const c = STAGE_COORDINATES[idx];
        return {
          photo,
          x: c.x,
          y: c.y,
          z: c.z,
          rotX: c.rotX,
          rotY: c.rotY,
          rotZ: c.rotZ,
          baseWidth: c.baseWidth,
          floatSpeed: c.speed,
          floatPhase: c.phase,
        };
      }
    );
  }, []);

  const ringCount = plates.length;
  const ringStep = 360 / ringCount;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseRy: tilt.ry,
      baseRx: tilt.rx,
      basePx: tilt.px,
      basePy: tilt.py,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        dragRef.current.moved = true;
      }

      if (mode === "stage") {
        setTilt({
          ry: Math.max(-24, Math.min(24, dragRef.current.baseRy + dx * 0.06)),
          rx: Math.max(-14, Math.min(14, dragRef.current.baseRx - dy * 0.04)),
          px: Math.max(-210, Math.min(210, dragRef.current.basePx + dx * 0.5)),
          py: Math.max(-120, Math.min(120, dragRef.current.basePy + dy * 0.36)),
        });
      } else if (Math.abs(dx) > 65) {
        const dir = dx > 0 ? -1 : 1;
        setRingIndex((prev) => (prev + dir + ringCount) % ringCount);
        dragRef.current.startX = e.clientX;
      }
      return;
    }

    // Subtle mouse-following parallax when not dragging
    const rect = arenaRef.current?.getBoundingClientRect();
    if (!rect || mode !== "stage") return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt((prev) => ({
      ...prev,
      ry: prev.ry * 0.9 + nx * 11 * 0.1,
      rx: prev.rx * 0.9 - ny * 7 * 0.1,
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const resetView = useCallback(() => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
    setRingIndex(0);
    setHoveredId(null);
  }, []);

  const stepRing = (delta: number) => {
    setRingIndex((prev) => (prev + delta + ringCount) % ringCount);
  };

  const activeRingPhoto = plates[ringIndex]?.photo;

  return (
    <section
      id="exhibition"
      className="relative overflow-hidden border-t border-gold/10 bg-midnight py-24 sm:py-32"
    >
      {/* Dramatic museum ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,180,119,0.085)_0%,rgba(16,16,20,0.65)_48%,#08080B_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.045] blur-[150px]"
      />

      {/* Section Header */}
      <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-gold/65" />
              <span className="text-[10px] font-medium tracking-[0.34em] text-gold uppercase">
                Signature 3D Exhibition
              </span>
            </div>
            <h2 className="font-serif text-4xl leading-[1.06] font-light text-ivory sm:text-5xl lg:text-6xl">
              Floating <span className="italic text-gold-soft">Digital Gallery</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/68 sm:text-[15px]">
              Drag across the dark exhibition space, hover to draw a frame forward
              in depth, or click any original photograph to inspect it full-screen.
            </p>
          </motion.div>

          {/* Interactive Exhibition Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMode("stage")}
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-[10px] font-medium tracking-[0.22em] uppercase transition-all duration-300 ${
                mode === "stage"
                  ? "border-gold bg-gold text-midnight"
                  : "border-ivory/20 bg-charcoal/50 text-ivory/75 hover:border-gold/60 hover:text-ivory"
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>3D Space</span>
            </button>

            <button
              type="button"
              onClick={() => setMode("ring")}
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-[10px] font-medium tracking-[0.22em] uppercase transition-all duration-300 ${
                mode === "ring"
                  ? "border-gold bg-gold text-midnight"
                  : "border-ivory/20 bg-charcoal/50 text-ivory/75 hover:border-gold/60 hover:text-ivory"
              }`}
            >
              <Orbit className="h-3.5 w-3.5" />
              <span>Depth Ring</span>
            </button>

            <button
              type="button"
              onClick={resetView}
              aria-label="Reset 3D gallery view"
              className="inline-flex items-center gap-1.5 border border-ivory/20 bg-charcoal/40 px-3.5 py-2.5 text-[10px] font-medium tracking-[0.2em] text-ivory/70 uppercase transition-colors hover:border-gold hover:text-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive 3D Arena (Desktop & Tablet) */}
      <div className="relative z-10 mt-14 hidden md:block">
        <div
          ref={arenaRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          data-cursor="DRAG"
          className={`perspective-arena relative mx-auto h-[620px] max-w-[1520px] touch-none select-none overflow-hidden lg:h-[710px] ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Subtle floor/horizon reflection grid line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-10 h-px gold-rule opacity-35"
          />

          {mode === "stage" ? (
            <div
              className="preserve-3d absolute inset-0 transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${tilt.px}px, ${tilt.py}px, 0px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {plates.map((plate) => {
                const isHovered = hoveredId === plate.photo.id;
                const someoneHovered = hoveredId !== null && !isHovered;
                const floatY =
                  Math.sin(time * plate.floatSpeed + plate.floatPhase) * 11;
                const floatX =
                  Math.cos(time * plate.floatSpeed * 0.65 + plate.floatPhase) *
                  6;
                const aspect = plate.photo.width / plate.photo.height;

                return (
                  <div
                    key={plate.photo.id}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) translate3d(calc(${plate.x}vw + ${floatX}px), calc(${plate.y * 0.72}% + ${floatY}px), ${
                        isHovered ? plate.z + 185 : plate.z
                      }px)`,
                      zIndex: isHovered
                        ? 80
                        : Math.round(plate.z + 300),
                      transition: isDragging
                        ? "none"
                        : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredId(plate.photo.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!dragRef.current.moved) {
                          onSelectPhoto(plate.photo);
                        }
                      }}
                      data-cursor="VIEW"
                      aria-label={`View ${plate.photo.title} in full screen`}
                      style={{
                        width: `${plate.baseWidth}px`,
                        aspectRatio: `${aspect}`,
                        transform: isHovered
                          ? "rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.18)"
                          : `rotateX(${plate.rotX}deg) rotateY(${plate.rotY}deg) rotateZ(${plate.rotZ}deg) scale(1)`,
                        opacity: someoneHovered ? 0.58 : 1,
                      }}
                      className={`group relative block overflow-hidden border bg-charcoal shadow-[0_32px_70px_-18px_rgba(0,0,0,0.95)] transition-all duration-500 ease-out ${
                        isHovered
                          ? "border-gold/90 shadow-[0_40px_90px_-12px_rgba(0,0,0,0.98),0_0_42px_rgba(212,180,119,0.28)]"
                          : "border-gold/25"
                      }`}
                    >
                      <Image
                        src={plate.photo.src}
                        alt={plate.photo.title}
                        fill
                        sizes="360px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent transition-opacity duration-300 ${
                          isHovered ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <div
                        className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 transition-all duration-300 ${
                          isHovered
                            ? "translate-y-0 opacity-100"
                            : "translate-y-2 opacity-0"
                        }`}
                      >
                        <div className="min-w-0 text-left">
                          <p className="text-[9px] tracking-[0.26em] text-gold uppercase">
                            {plate.photo.category}
                          </p>
                          <p className="truncate font-serif text-sm text-ivory">
                            {plate.photo.title}
                          </p>
                        </div>
                        <Maximize2 className="h-3.5 w-3.5 shrink-0 text-gold" />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            /* 3D Depth Ring Carousel Mode */
            <div className="relative flex h-full w-full items-center justify-center">
              <div
                className="preserve-3d relative h-[420px] w-full max-w-[340px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateZ(-520px) rotateY(${-ringIndex * ringStep}deg)`,
                }}
              >
                {plates.map((plate, idx) => {
                  const angle = idx * ringStep;
                  const isActive = idx === ringIndex;
                  const aspect = plate.photo.width / plate.photo.height;
                  const cardW = plate.photo.orientation === "landscape" ? 320 : 210;
                  return (
                    <div
                      key={plate.photo.id}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(560px)`,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (isActive) onSelectPhoto(plate.photo);
                          else setRingIndex(idx);
                        }}
                        data-cursor={isActive ? "VIEW" : "OPEN"}
                        style={{
                          width: `${cardW}px`,
                          aspectRatio: `${aspect}`,
                        }}
                        className={`group relative block overflow-hidden border bg-charcoal shadow-[0_32px_70px_-16px_rgba(0,0,0,0.95)] transition-all duration-500 ${
                          isActive
                            ? "border-gold/90 shadow-[0_0_45px_rgba(212,180,119,0.28)]"
                            : "border-gold/20 opacity-65 hover:opacity-95"
                        }`}
                      >
                        <Image
                          src={plate.photo.src}
                          alt={plate.photo.title}
                          fill
                          sizes="340px"
                          className="object-cover"
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Ring mode controls */}
              <button
                type="button"
                aria-label="Previous exhibition photograph"
                onClick={() => stepRing(-1)}
                className="absolute left-6 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-gold/40 bg-midnight/75 text-gold backdrop-blur-md transition-all hover:bg-gold hover:text-midnight lg:left-12"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next exhibition photograph"
                onClick={() => stepRing(1)}
                className="absolute right-6 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-gold/40 bg-midnight/75 text-gold backdrop-blur-md transition-all hover:bg-gold hover:text-midnight lg:right-12"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {activeRingPhoto && (
                <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex flex-col items-center text-center">
                  <span className="text-[10px] tracking-[0.3em] text-gold uppercase">
                    {activeRingPhoto.category} —{" "}
                    {String(ringIndex + 1).padStart(2, "0")} /{" "}
                    {String(ringCount).padStart(2, "0")}
                  </span>
                  <p className="mt-1 font-serif text-2xl text-ivory">
                    {activeRingPhoto.title}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Subtle interactive hint bar */}
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between px-8 text-[10px] tracking-[0.26em] text-muted uppercase lg:px-10">
          <span>
            {mode === "stage"
              ? "Drag to orbit • Hover to elevate • Click to view full-screen"
              : "Drag or use arrows to revolve • Click active frame to expand"}
          </span>
          <span className="text-gold/80">
            {plates.length} Original Exhibition Plates
          </span>
        </div>
      </div>

      {/* Mobile Touch-Friendly 3D Horizontal Exhibition Rail */}
      <div className="relative z-10 mt-10 md:hidden">
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 pt-4">
          {plates.map((plate, idx) => {
            const aspect = plate.photo.width / plate.photo.height;
            return (
              <motion.button
                key={plate.photo.id}
                type="button"
                onClick={() => onSelectPhoto(plate.photo)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: Math.min(idx * 0.04, 0.24) }}
                className="relative flex w-[74vw] shrink-0 snap-center flex-col items-start text-left"
              >
                <div
                  style={{
                    aspectRatio: `${Math.max(0.68, Math.min(1.6, aspect))}`,
                  }}
                  className="relative w-full overflow-hidden border border-gold/30 bg-charcoal shadow-[0_24px_55px_-16px_rgba(0,0,0,0.95)]"
                >
                  <Image
                    src={plate.photo.src}
                    alt={plate.photo.title}
                    fill
                    sizes="76vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex w-full items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[9px] tracking-[0.26em] text-gold uppercase">
                      {plate.photo.category}
                    </p>
                    <p className="font-serif text-lg text-ivory">
                      {plate.photo.title}
                    </p>
                  </div>
                  <span className="text-[10px] text-muted tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
