"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PhotoItem, STORY_PHOTOS } from "@/data/photos";

interface StorytellingSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

export default function StorytellingSection({
  onSelectPhoto,
}: StorytellingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".story-reveal", {
        y: 38,
        opacity: 0,
        duration: 0.95,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.to(".story-parallax-slow", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".story-parallax-fast", {
        yPercent: -16,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [primary, secondary, tertiary] = STORY_PHOTOS;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-gold/10 bg-midnight py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[500px] w-[500px] rounded-full bg-gold/[0.045] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial headline */}
        <div className="story-reveal mx-auto max-w-4xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold/60" />
            <span className="text-[10px] font-medium tracking-[0.34em] text-gold uppercase">
              Visual Storytelling
            </span>
            <span className="h-px w-8 bg-gold/60" />
          </div>
          <h2 className="font-serif text-4xl leading-[1.08] font-light text-ivory sm:text-5xl lg:text-6xl">
            Nature Is Art.{" "}
            <span className="italic text-gold-soft">
              Photography Is How We Preserve It.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-ivory/68 sm:text-base">
            In the quiet spaces between light and weather, ordinary moments turn
            cinematic—mist gathering along timber rails, rain balancing on a
            single leaf, towering silhouettes waiting out a storm.
          </p>
        </div>

        {/* Asymmetric photographic triptych */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:mt-24">
          {primary && (
            <div className="story-reveal story-parallax-slow md:col-span-7">
              <button
                type="button"
                onClick={() => onSelectPhoto(primary)}
                data-cursor="VIEW"
                className="group block w-full text-left"
              >
                <div className="relative overflow-hidden border border-gold/25 bg-charcoal shadow-[0_32px_70px_-20px_rgba(0,0,0,0.95)] transition-colors duration-500 group-hover:border-gold/75">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={primary.src}
                    alt={primary.title}
                    width={primary.width}
                    height={primary.height}
                    loading="lazy"
                    className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl text-ivory">
                    {primary.title}
                  </h3>
                  <span className="text-[10px] tracking-[0.26em] text-gold uppercase">
                    I. {primary.category}
                  </span>
                </div>
              </button>
            </div>
          )}

          <div className="flex flex-col gap-8 md:col-span-5">
            {secondary && (
              <div className="story-reveal story-parallax-fast md:pl-8">
                <button
                  type="button"
                  onClick={() => onSelectPhoto(secondary)}
                  data-cursor="VIEW"
                  className="group block w-full text-left"
                >
                  <div className="relative mx-auto max-w-[290px] overflow-hidden border border-gold/25 bg-charcoal shadow-[0_28px_65px_-20px_rgba(0,0,0,0.95)] transition-colors duration-500 group-hover:border-gold/75 md:ml-auto md:mr-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={secondary.src}
                      alt={secondary.title}
                      width={secondary.width}
                      height={secondary.height}
                      loading="lazy"
                      className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-end gap-4">
                    <span className="text-[10px] tracking-[0.26em] text-gold uppercase">
                      II. {secondary.category}
                    </span>
                    <h3 className="font-serif text-xl text-ivory">
                      {secondary.title}
                    </h3>
                  </div>
                </button>
              </div>
            )}

            {tertiary && (
              <div className="story-reveal md:pr-6">
                <button
                  type="button"
                  onClick={() => onSelectPhoto(tertiary)}
                  data-cursor="VIEW"
                  className="group block w-full text-left"
                >
                  <div className="relative max-w-[275px] overflow-hidden border border-gold/25 bg-charcoal shadow-[0_28px_65px_-20px_rgba(0,0,0,0.95)] transition-colors duration-500 group-hover:border-gold/75">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tertiary.src}
                      alt={tertiary.title}
                      width={tertiary.width}
                      height={tertiary.height}
                      loading="lazy"
                      className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4 max-w-[275px]">
                    <h3 className="font-serif text-xl text-ivory">
                      {tertiary.title}
                    </h3>
                    <span className="text-[10px] tracking-[0.26em] text-gold uppercase">
                      III. {tertiary.category}
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
