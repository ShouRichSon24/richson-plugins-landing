"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// F11 — video dekoratif brand (vid_footer.mp4), reusable:
// - Footer (bulat kecil) & halaman auth (full-bleed) memakai komponen sama.
// - autoplay/loop/muted + poster fallback, dihormati prefers-reduced-motion
//   (tampil frame poster statis).
interface FooterVideoProps {
  className?: string;
  mediaClassName?: string;
}

export default function FooterVideo({
  className,
  mediaClassName = "rounded-full",
}: FooterVideoProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div aria-hidden="true" className={cn("opacity-90", className)}>
      {reduced ? (
        <Image
          src="/poster_footer.svg"
          alt=""
          width={800}
          height={800}
          className={cn("h-full w-full object-cover", mediaClassName)}
          unoptimized
        />
      ) : (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/poster_footer.svg"
          tabIndex={-1}
          className={cn("h-full w-full object-cover", mediaClassName)}
        >
          <source src="/vid_footer.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}