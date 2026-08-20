"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import DiagonalBands from "@/components/DiagonalBands";
import FooterVideo from "@/components/FooterVideo";
import Marquee from "@/components/Marquee";
import { SOCIAL_LINKS } from "@/lib/data";
import { track, trackDiscord } from "@/lib/analytics";
import {
  DiscordIcon,
  InstagramIcon,
  PlusIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "@/components/icons";

// Footer (F8/F11, §7.8):
// - Background pola diagonal solid identik Hero (§5.4), bubble border atas (§5.6).
// - Marquee atas footer, non-sticky (§5.7).
// - vid_footer.mp4: dekoratif, autoplay/loop/muted, aria-hidden, poster fallback,
//   dihormati prefers-reduced-motion (tampil frame statis) — F11.
// - Logo putih solid tidak lolos kontras di atas pita terang -> pakai filter
//   invert sebagai varian gelap sementara. PENDING §5.1: ganti dengan
//   /logo_dark.png bila aset tersedia.
const FOOTER_LINKS = [
  {
    title: "Products",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Addons", href: "/products#addons" },
      { label: "Models", href: "/products#models" },
      { label: "Builds", href: "/products#builds" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "Help / Support", href: "/help" },
      { label: "Terms & Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Discord Community", href: SOCIAL_LINKS.discord },
      { label: "Member Portal", href: "#" },
    ],
  },
];
// TODO: link Terms/Privacy/About/Blog/Portal — halaman di luar scope PRD §6.

// Marquee CTA besar (footer-top): pasangan ✦ [Button] ✦ berulang,
// scroll ke kiri. Tombol pill hitam + ikon plus (PRD §5.7).
const FOOTER_CTA = [
  {
    label: "Get Started",
    href: "/#hero",
    track: () => track("footer_marquee_click", { label: "Get Started" }),
  },
  {
    label: "Join Discord",
    href: SOCIAL_LINKS.discord,
    track: () => trackDiscord("footer-marquee"),
  },
  {
    label: "Browse Plugins",
    href: "/products",
    track: () => track("footer_marquee_click", { label: "Browse Plugins" }),
  },
  {
    label: "View Products",
    href: "/products",
    track: () => track("footer_marquee_click", { label: "View Products" }),
  },
];

function FooterCtaSequence() {
  // Satu rangkaian kalimat yang mengalir rapat: [Button][✦][Text][✦][Button]...
  // - TANPA flex gap; tiap elemen memakai margin simetris mx-1 (4px kiri+kanan)
  //   => jarak antar elemen = 8px di SEMUA titik, termasuk titik sambungan
  //   antara salinan ke-1 & ke-2 (seam) saat Marquee menduplikasi children
  //   untuk translateX(-50%) — ritme loop konsisten tanpa lubang/nempel.
  // - Ukuran font & tombol diperkecil agar proporsional rapat seperti marquee lain.
  const items: ReactNode[] = [];
  FOOTER_CTA.forEach((c) => {
    items.push(
      <span
        key={`${c.label}-sep`}
        aria-hidden="true"
        className="mx-2 shrink-0 text-[45px] leading-none text-plum"
      >
        ✦
      </span>,
    );
    items.push(
      <a
        key={`${c.label}-btn`}
        href={c.href}
        onClick={c.track}
        target={c.href.startsWith("http") ? "_blank" : undefined}
        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="mx-2 inline-flex shrink-0 items-center gap-3 rounded-full bg-ink-950 px-12 py-5 text-[35px] font-bold leading-none text-white transition-colors duration-300 ease-spring hover:bg-plum md:px-14 md:py-6 md:text-[40px]"
      >
        <PlusIcon size={34} />
        {c.label}
      </a>,
    );
  });
  return <span className="flex shrink-0 items-center">{items}</span>;
}

export default function Footer() {
  return (
    <footer className="relative px-3 pb-3 pt-10 md:px-6 md:pb-6 md:pt-14 lg:px-10">
      {/* Marquee CTA atas footer — bar mengambang terpisah dari kartu (§5.7) */}
      <Marquee
        decorative={false}
        className="relative mb-5 rounded-2xl border border-ink-950/10 bg-ink-5 px-3 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.6)] md:mb-6 md:px-5"
      >
        <FooterCtaSequence />
      </Marquee>

      {/* Kartu footer — bubble mengambang (PRD §5.6) */}
      <div className="relative overflow-hidden rounded-[1.5rem] shadow-[0_-30px_80px_-40px_rgba(0,0,0,0.85)] md:rounded-[2rem]">
        <DiagonalBands />

        <div className="relative mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 md:pb-16 md:pt-24 lg:px-12">
          {/* 2 kolom utama + divider vertikal aksen */}
          <div className="grid gap-12 lg:grid-cols-[1fr_1px_1.5fr] lg:gap-0">
            {/* Kolom kiri — brand + video bulat + social */}
            <div className="lg:pr-14 xl:pr-16">
              <div className="flex flex-col items-start gap-6">
                <Image
                  src="/logo.png"
                  alt="RichSon Plugins logo"
                  width={2048}
                  height={2048}
                  className="h-16 w-16 invert md:h-20 md:w-20"
                />
                <p className="font-pixel text-xs uppercase tracking-[0.18em] text-ink-950">
                  RichSon
                  <br />
                  Plugin&apos;s
                </p>
                <p className="max-w-xs text-sm leading-relaxed text-ink-900/75">
                  Premium plugins, addons, models &amp; builds for Minecraft
                  servers (Paper/Spigot).
                </p>
              </div>

              {/* Video bulat sebagai pendamping brand */}
              <div className="mt-9">
                <FooterVideo className="relative h-32 w-32 md:h-40 md:w-40 lg:h-44 lg:w-44" />
              </div>

              {/* Social icons — di bawah kolom kiri, berjajar rapi */}
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {[
                  { icon: <DiscordIcon size={18} />, href: SOCIAL_LINKS.discord, label: "Discord", track: () => trackDiscord("footer") },
                  { icon: <XTwitterIcon size={18} />, href: SOCIAL_LINKS.twitter, label: "X / Twitter" },
                  { icon: <InstagramIcon size={18} />, href: SOCIAL_LINKS.instagram, label: "Instagram" },
                  { icon: <YoutubeIcon size={18} />, href: SOCIAL_LINKS.youtube, label: "YouTube" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    onClick={s.track}
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink-950/15 text-ink-950 transition-all duration-500 ease-spring hover:border-plum hover:bg-plum hover:text-white"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Divider vertikal aksen — full height mengikuti konten */}
            <div
              aria-hidden="true"
              className="hidden w-px bg-plum/60 lg:block"
            />

            {/* Kolom kanan — sub-kolom menu */}
            <div className="lg:pl-14 xl:pl-16">
              <nav
                aria-label="Footer links"
                className="grid grid-cols-2 gap-10 sm:grid-cols-3"
              >
                {FOOTER_LINKS.map((col) => (
                  <div key={col.title}>
                    <h3 className="font-pixel text-[9px] uppercase tracking-[0.22em] text-ink-950/60">
                      {col.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel={
                              link.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-sm font-medium text-ink-900/80 transition-colors duration-300 ease-spring hover:text-plum"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom bar — full width, dipisah garis horizontal tipis */}
        <div className="relative border-t border-ink-950/15">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-ink-900/70 md:flex-row md:items-center md:justify-between md:px-10 lg:px-12">
            <p>Copyright © 2026 RichSon Plugins — All rights reserved</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href="#"
                className="transition-colors duration-300 ease-spring hover:text-plum"
              >
                Terms &amp; Conditions
              </a>
              <a
                href="#"
                className="transition-colors duration-300 ease-spring hover:text-plum"
              >
                Privacy Policy
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-7xl px-6 pb-6 text-xs text-ink-900/50 md:px-10 lg:px-12">
            RichSon Plugins is not affiliated with Minecraft or Mojang AB.
          </div>
        </div>
      </div>
    </footer>
  );
}