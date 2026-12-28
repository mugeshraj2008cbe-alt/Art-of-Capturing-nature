"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!canHover || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor], a, button"
      ) as HTMLElement | null;

      if (target) {
        const custom = target.getAttribute("data-cursor");
        setLabel(custom || "");
        if (ringRef.current) {
          ringRef.current.dataset.hover = custom ? "labeled" : "active";
        }
      } else {
        setLabel("");
        if (ringRef.current) {
          ringRef.current.dataset.hover = "idle";
        }
      }
    };

    const handleLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const handleEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[999]">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-gold transition-opacity duration-300"
      />
      <div
        ref={ringRef}
        data-hover="idle"
        className="fixed left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-gold/55 bg-gold/0 transition-[width,height,background-color,border-color,opacity] duration-300 ease-out data-[hover=active]:h-12 data-[hover=active]:w-12 data-[hover=active]:border-gold data-[hover=active]:bg-gold/10 data-[hover=labeled]:h-16 data-[hover=labeled]:w-16 data-[hover=labeled]:border-gold/80 data-[hover=labeled]:bg-midnight/75 data-[hover=labeled]:backdrop-blur-sm"
      >
        {label && (
          <span className="text-[9px] font-medium tracking-[0.2em] text-ivory uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
