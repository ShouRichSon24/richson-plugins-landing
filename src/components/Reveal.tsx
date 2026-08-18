"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}

// Scroll-reveal: hanya transform + opacity (GPU-safe). IntersectionObserver —
// TIDAK pakai window scroll listener (PRD §9 & skill §6).
// Menghormati prefers-reduced-motion: elemen langsung tampil.
export default function Reveal({
  children,
  className,
  delay = 0,
  as: asTag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  const Tag: ElementType = asTag;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -48px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined }}
      className={cn(
        "transition-[transform,opacity,filter] duration-[900ms] ease-spring will-change-transform",
        shown
          ? "translate-y-0 opacity-100 blur-0"
          : "translate-y-14 opacity-0 blur-md",
        className,
      )}
    >
      {children}
    </Tag>
  );
}