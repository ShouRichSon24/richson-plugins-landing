import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BoltIcon } from "@/components/icons";

interface MarqueeProps {
  items?: string[];
  children?: ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: number;
  decorative?: boolean;
}

// Marquee berjalan (PRD §5.7): marquee-top, hero-bottom, footer-top.
// - Non-sticky: mengikuti scroll normal (bukan sticky/fixed).
// - Pause on hover via CSS utility marquee-track.
// - `decorative` default true -> aria-hidden (murni promosi/berulang).
// - `children`: render konten custom (diduplikasi untuk loop mulus -50%);
//   copy kedua di-aria-hidden + inert supaya hanya satu set fokus/klik.
// - Animasi transform-only, mati otomatis saat prefers-reduced-motion.
export default function Marquee({
  items,
  children,
  className,
  reverse = false,
  duration = 34,
  decorative = true,
}: MarqueeProps) {
  const style = { "--marquee-duration": `${duration}s` } as CSSProperties;

  return (
    <div
      aria-hidden={decorative ? true : undefined}
      className={cn("overflow-hidden whitespace-nowrap", className)}
    >
      <div
        className={cn(
          "flex w-max items-center py-3",
          reverse ? "marquee-track-reverse" : "marquee-track",
        )}
        style={style}
      >
        {children ? (
          <>
            <div className="flex shrink-0 items-center">{children}</div>
            <div
              aria-hidden="true"
              inert
              className="flex shrink-0 items-center"
            >
              {children}
            </div>
          </>
        ) : (
          // Duplikasi 2x wajib: keyframes translateX(-50%) mulus hanya jika
          // track berisi dua salinan konten identik (loop seamless, tanpa jeda).
          [...(items ?? []), ...(items ?? [])].map((item, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center font-pixel text-[10px] uppercase tracking-[0.22em]"
            >
              <span className="px-6">{item}</span>
              <BoltIcon size={12} className="opacity-70" />
            </span>
          ))
        )}
      </div>
    </div>
  );
}