import Image from "next/image";
import type { ReactNode } from "react";
import DiagonalBands from "@/components/DiagonalBands";

// PageBanner (PRD_Halaman_Pendukung_v1 §2.4): versi ringkas dari Hero.
// Bubble card + DiagonalBands di paling atas konten (di bawah navbar), tanpa
// karakter/typewriter — cuma judul + subjudul (+ children opsional, mis. search).
// Aturan PRD §2.2: bubble border + diagonal bands hanya 1 titik per halaman.
interface PageBannerProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  logo?: boolean;
}

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  children,
  logo = false,
}: PageBannerProps) {
  return (
    <section className="px-3 pt-3 md:px-6 md:pt-4 lg:px-10">
      <div className="relative overflow-hidden rounded-[1.5rem] shadow-[0_30px_80px_-35px_rgba(0,0,0,0.85)] md:rounded-[2rem]">
        <DiagonalBands />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="max-w-3xl">
              {eyebrow && (
                <span className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.22em] text-mango">
                  {eyebrow}
                </span>
              )}
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.02] text-ink-950 md:text-6xl">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink-900/85 md:text-xl">
                  {subtitle}
                </p>
              )}
              {children}
            </div>

            {logo && (
              <div className="relative hidden lg:block">
                <Image
                  src="/logo.png"
                  alt="RichSon Plugins logo"
                  width={2048}
                  height={2048}
                  priority
                  className="h-auto w-full max-w-[36rem] invert drop-shadow-[0_24px_50px_rgba(10,10,10,0.3)]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}