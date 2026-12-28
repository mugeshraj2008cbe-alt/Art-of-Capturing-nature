"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Instagram } from "lucide-react";
import { HERO_FLOATING_PHOTOS, PhotoItem } from "@/data/photos";
import { SITE } from "@/lib/site";
import AmbientParticleCanvas from "./AmbientParticleCanvas";
import MagneticButton from "./MagneticButton";

interface HeroSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

interface FloatingSlotConfig {
  className: string;
  widthPx: number;
  rotateZ: number;
  rotateY: number;
  rotateX: number;
  depth: number;
  floatClass: string;
  delay: number;
}

/**
 * Spatial coordinates for the 6 original photographs floating around
 * the central editorial heading on desktop/tablet screens.
 */
const HERO_SLOTS: FloatingSlotConfig[] = [
  {
    // Left upper landscape — Misty forest crested bird
    className: "left-[2.5%] top-[14%] w-[165px] lg:left-[4%] lg:top-[16%] lg:w-[235px] xl:w-[270px]",
    widthPx: 270,
    rotateZ: -4.5,
    rotateY: 16,
    rotateX: 4,
    depth: 38,
    floatClass: "animate-float-a",
    delay: 0.28,
  },
  {
    // Right upper portrait — White rain lilies twilight
    className: "right-[3%] top-[13%] w-[112px] lg:right-[6%] lg:top-[14%] lg:w-[150px] xl:w-[172px]",
    widthPx: 172,
    rotateZ: 5,
    rotateY: -18,
    rotateX: 3,
    depth: 52,
    floatClass: "animate-float-b",
    delay: 0.4,
  },
  {
    // Right lower portrait — Twin pines storm clouds
    className: "right-[2%] bottom-[13%] w-[110px] lg:right-[4.5%] lg:bottom-[14%] lg:w-[148px] xl:w-[168px]",
    widthPx: 168,
    rotateZ: -3.2,
    rotateY: -14,
    rotateX: -4,
    depth: 30,
    floatClass: "animate-float-a",
    delay: 0.52,
  },
  {
    // Left lower landscape — Dew-touched cream rosebud
    className: "left-[4%] bottom-[13%] w-[155px] lg:left-[6%] lg:bottom-[14%] lg:w-[225px] xl:w-[258px]",
    widthPx: 258,
    rotateZ: 3.4,
    rotateY: 14,
    rotateX: -3,
    depth: 44,
    floatClass: "animate-float-b",
    delay: 0.46,
  },
  {
    // Upper center-left subtle depth frame — Dried gold rose
    className: "hidden xl:block left-[20%] bottom-[6%] xl:w-[126px]",
    widthPx: 126,
    rotateZ: -6,
    rotateY: 20,
    rotateX: 2,
    depth: 20,
    floatClass: "animate-float-a",
    delay: 0.62,
  },
  {
    // Upper right subtle depth frame — Scarlet rosebud noir halo
    className: "hidden xl:block right-[19.5%] top-[8%] xl:w-[122px]",
    widthPx: 122,
    rotateZ: 4.5,
    rotateY: -16,
    rotateX: -3,
    depth: 24,
    floatClass: "animate-float-b",
    delay: 0.58,
  },
];

function HeroFloatingFrame({
  photo,
  slot,
  mouseX,
  mouseY,
  onSelectPhoto,
}: {
  photo: PhotoItem;
  slot: FloatingSlotConfig;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
  onSelectPhoto: (photo: PhotoItem) => void;
}) {
  const tx = useTransform(mouseX, [-1, 1], [-slot.depth, slot.depth]);
  const ty = useTransform(mouseY, [-1, 1], [-slot.depth * 0.65, slot.depth * 0.65]);
  const aspect = photo.width / photo.height;

  return (
    <motion.div
      style={{ x: tx, y: ty, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, scale: 0.88, y: 28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.05, delay: slot.delay, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-auto absolute hidden md:block ${slot.className}`}
    >
      <div className={slot.floatClass}>
        <button
          type="button"
          onClick={() => onSelectPhoto(photo)}
          data-cursor="VIEW"
          aria-label={`Inspect ${photo.title}`}
          style={{
            aspectRatio: `${aspect}`,
            transform: `perspective(900px) rotateY(${slot.rotateY}deg) rotateX(${slot.rotateX}deg) rotateZ(${slot.rotateZ}deg)`,
          }}
          className="group relative block w-full overflow-hidden border border-gold/25 bg-charcoal shadow-[0_28px_65px_-20px_rgba(0,0,0,0.92),0_0_0_1px_rgba(212,180,119,0.08)] transition-all duration-700 ease-out hover:z-30 hover:scale-110 hover:border-gold/80 hover:shadow-[0_34px_80px_-14px_rgba(0,0,0,0.98),0_0_32px_rgba(212,180,119,0.22)]"
        >
          <Image
            src={photo.src}
            alt={photo.title}
            fill
            sizes="(max-width: 1024px) 180px, 280px"
            priority={slot.delay < 0.45}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-2.5 opacity-0 transition-all duration-500 group-hover:opacity-100">
            <span className="truncate text-left font-serif text-xs tracking-wide text-ivory">
              {photo.title}
            </span>
          </div>
        </button>
      </div>
    </motion.div>
  );
}

export default function HeroSection({ onSelectPhoto }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 20 });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [rawX, rawY]);

  const mobileHeroStrip = HERO_FLOATING_PHOTOS.slice(0, 3);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-midnight pt-24 pb-16"
    >
      {/* Slow cinematic ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(212,180,119,0.09)_0%,rgba(20,20,20,0.45)_42%,#08080B_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-gold/[0.06] blur-[140px] animate-gold-pulse"
      />
      <div
        aria-hidden="true"
        className="cinema-grain pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Subtle Three.js floating golden dust */}
      <AmbientParticleCanvas
        className="absolute inset-0 z-[1]"
        density={95}
        opacity={0.5}
      />

      {/* 3D Floating Original Photographs framing the headline */}
      <div className="pointer-events-none absolute inset-0 z-[3] mx-auto max-w-[1600px] perspective-arena">
        {HERO_FLOATING_PHOTOS.map((photo, idx) => {
          const slot = HERO_SLOTS[idx];
          if (!slot) return null;
          return (
            <HeroFloatingFrame
              key={photo.id}
              photo={photo}
              slot={slot}
              mouseX={smoothX}
              mouseY={smoothY}
              onSelectPhoto={onSelectPhoto}
            />
          );
        })}
      </div>

      {/* Central Typography & CTAs */}
      <div className="relative z-[10] mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex items-center gap-3.5"
        >
          <span className="h-px w-8 bg-gold/60 sm:w-12" />
          <span className="text-[10px] font-medium tracking-[0.34em] text-gold uppercase sm:text-[11px]">
            {SITE.brandName}
          </span>
          <span className="h-px w-8 bg-gold/60 sm:w-12" />
        </motion.div>

        <h1 className="font-serif text-[2.8rem] leading-[1.03] font-light tracking-[-0.01em] text-ivory sm:text-6xl md:text-[4.65rem] lg:text-[5.5rem]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Discover The Beauty
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="block italic text-gold-soft"
            >
              Beyond The Frame.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl font-sans text-sm leading-relaxed font-light tracking-[0.03em] text-ivory/75 sm:text-base"
        >
          {SITE.subTagline}
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
        >
          <MagneticButton
            href="#exhibition"
            cursorLabel="EXPLORE"
            className="group inline-flex items-center justify-center gap-2.5 bg-gold px-8 py-4 text-[11px] font-semibold tracking-[0.24em] text-midnight uppercase transition-all duration-300 hover:bg-gold-soft"
          >
            <span>Explore Photography</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <MagneticButton
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="OPEN"
            className="group inline-flex items-center justify-center gap-2.5 border border-ivory/30 bg-midnight/45 px-8 py-4 text-[11px] font-medium tracking-[0.24em] text-ivory uppercase backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>Connect With Us</span>
          </MagneticButton>
        </motion.div>

        {/* Mobile preview fan of original photos so mobile users also see imagery immediately */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-12 grid w-full max-w-sm grid-cols-3 items-center gap-3 md:hidden"
        >
          {mobileHeroStrip.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(photo)}
              aria-label={`Inspect ${photo.title}`}
              style={{
                aspectRatio: `${photo.width / photo.height}`,
                transform: idx === 0 ? "rotate(-4deg)" : idx === 2 ? "rotate(4deg)" : "translateY(-8px)",
              }}
              className="relative overflow-hidden border border-gold/30 bg-charcoal shadow-2xl"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="33vw"
                priority
                className="object-cover"
              />
            </button>
          ))}
        </motion.div>
      </div>

      {/* Animated scroll indicator */}
      <motion.a
        href="#exhibition"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.8 }}
        aria-label="Scroll to 3D floating gallery"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/55 transition-colors hover:text-gold md:flex"
      >
        <span className="text-[9px] tracking-[0.34em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-gold/80" />
        </motion.div>
      </motion.a>
    </section>
  );
}
