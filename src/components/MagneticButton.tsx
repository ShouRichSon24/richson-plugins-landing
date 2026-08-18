"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

// Magnetic hover physics — transform-only, disabled saat reduced-motion.
// Internal tension: konten digeser mengikuti kursor lalu "spring" kembali.
// Pemanggil memasukkan elemen interaktif (button/link) sebagai children.
export default function MagneticButton({
  children,
  className,
  strength = 0.18,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    setOffset({ x, y });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    setHovering(false);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={handleLeave}
      className={cn("inline-block", className)}
    >
      <div
        className={cn(
          "transition-transform duration-700 ease-spring will-change-transform",
          hovering ? "scale-[1.02]" : "scale-100",
        )}
        style={{
          transform: hovering
            ? `translate3d(${offset.x}px, ${offset.y}px, 0)`
            : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}