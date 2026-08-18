"use client";

import Image from "next/image";
import Link from "next/link";
import DiagonalBands from "@/components/DiagonalBands";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import { ArrowUpRightIcon, DiscordIcon, StarIcon } from "@/components/icons";
import { MARQUEE_ITEMS, SOCIAL_LINKS } from "@/lib/data";
import { trackDiscord, trackHeroCta } from "@/lib/analytics";
import Typewriter from "@/components/Typewriter";

// Hero Section (F2, §7.2):
// - Kartu mengambang: rounded besar di keempat sudut + margin kiri/kanan,
//   terpisah jelas dari marquee bar di bawahnya.
// - Background pola diagonal solid 4-warna (§5.4) — hard-edge, bukan gradient.
// - Teks gelap karena bg terang (kontras §5.4). min-h memakai dvh (§9).
export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="px-3 pt-3 md:px-6 md:pt-4 lg:px-10"
    >
      {/* Kartu hero — bubble mengambang (PRD §5.6) */}
      <div className="relative overflow-hidden rounded-[1.5rem] shadow-[0_30px_80px_-35px_rgba(0,0,0,0.85)] md:rounded-[2rem]">
        <DiagonalBands />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24 lg:px-12">
          <div className="grid min-h-[100dvh] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
            {/* ---------- Left: copy ---------- */}
            <div className="relative z-10">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-ink-950/90 px-4 py-1.5 font-pixel text-[9px] uppercase tracking-[0.22em] text-mango">
                  <StarIcon size={11} />
                  Premium plugins for Paper &amp; Spigot
                </span>
              </Reveal>

              <Reveal delay={90}>
                <h1
                  id="hero-heading"
                  className="mt-6 font-display text-[2.75rem] font-bold leading-[1.02] text-ink-950 md:text-6xl xl:text-7xl"
                >
                  <span aria-hidden="true">
                    Take Your
                    <br />
                    Minecraft Server to the
                    <br />
                    {/* Rotating typewriter highlight — grammar: "...to the Next Level" */}
                    <span className="relative inline-block whitespace-nowrap">
                      <Typewriter />
                      <span
                        className="absolute -bottom-2 left-0 h-3 w-full md:h-4"
                        style={{
                          background: "rgba(169, 49, 105, 0.28)",
                          clipPath:
                            "polygon(0 0, 100% 12%, 100% 100%, 0 86%)",
                        }}
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                  <span className="sr-only">
                    Take Your Minecraft Server to the Next Level
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={170}>
                <p className="mt-7 max-w-xl text-lg font-medium leading-relaxed text-ink-900/85 md:text-xl">
                  Premium plugins, addons, models &amp; builds — one-time
                  lifetime license, full documentation, and free updates.
                  Focus on growing your server; let RichSon handle the
                  technical side.
                </p>
              </Reveal>

              <Reveal delay={250}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  {/* Primary CTA — button-in-button trailing icon */}
                  <Link
                    href="/products"
                    onClick={trackHeroCta}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink-950 py-3 pl-7 pr-3 text-base font-semibold text-white transition-transform duration-500 ease-spring hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span className="relative z-10">Browse All Products</span>
                    <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-transform duration-700 ease-spring group-hover:translate-x-0.5 group-hover:scale-105 group-hover:-translate-y-0.5">
                      <ArrowUpRightIcon size={17} />
                    </span>
                    <span
                      className="absolute inset-0 -translate-x-full transition-transform duration-700 ease-spring group-hover:translate-x-0"
                      style={{ background: "#a73169" }}
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href={SOCIAL_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackDiscord("hero")}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink-950/20 px-6 py-3 text-base font-semibold text-ink-950 transition-all duration-500 ease-spring hover:border-ink-950 hover:bg-ink-950 hover:text-white"
                  >
                    <DiscordIcon size={17} />
                    Join Discord
                  </a>
                </div>
              </Reveal>

              <Reveal delay={330}>
                <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-ink-950/75">
                  <span className="flex items-center gap-2">
                    <span className="flex text-plum">
                      <StarIcon size={15} />
                      <StarIcon size={15} />
                      <StarIcon size={15} />
                      <StarIcon size={15} />
                      <StarIcon size={15} />
                    </span>
                    4.9/5 customer rating
                  </span>
                  <span className="h-4 w-px bg-ink-950/20" aria-hidden="true" />
                  <span>Lifetime license</span>
                  <span className="h-4 w-px bg-ink-950/20" aria-hidden="true" />
                  <span>Free updates forever</span>
                </div>
              </Reveal>
            </div>

            {/* ---------- Right: character illustration (hidden < md, portrait) ---------- */}
            <Reveal
              delay={220}
              className="relative mx-auto hidden w-full max-w-[240px] md:block md:max-w-sm"
            >
              <div className="relative">
                <div className="absolute inset-x-4 bottom-2 top-6 rounded-t-full bg-ink-950/10 blur-2xl" aria-hidden="true" />
                <Image
                  src="/hero_section.png"
                  alt="RichSon adventurer character pointing forward"
                  width={333}
                  height={548}
                  priority
                  className="animate-float relative w-full drop-shadow-[0_30px_50px_rgba(10,10,10,0.35)]"
                />
                {/* Floating stat chip — double-bezel */}
                <div className="absolute -left-6 bottom-10 hidden rotate-[-3deg] p-1 md:block">
                  <div className="rounded-2xl border border-ink-950/10 bg-ink-950/95 p-3 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)]">
                    <p className="font-pixel text-base text-mango">2.5K+</p>
                    <p className="mt-1 text-[11px] font-medium text-white/60">
                      servers connected
                    </p>
                  </div>
                </div>
                <div className="absolute -right-2 top-[42%] hidden rotate-[4deg] p-1 md:block">
                  <div className="rounded-2xl border border-ink-950/10 bg-ink-950/95 p-3">
                    <p className="font-pixel text-[10px] text-coral">100%</p>
                    <p className="mt-1 text-[11px] font-medium text-white/60">
                      Paper compatible
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Marquee bawah hero — bar mengambang terpisah dari kartu (§5.7) */}
      <Marquee
        items={MARQUEE_ITEMS}
        className="relative mt-5 rounded-full border border-white/10 bg-ink-900 text-mango md:mt-6"
      />
    </section>
  );
}