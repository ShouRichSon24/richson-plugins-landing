"use client";

import { useState } from "react";
import type { Product } from "@/lib/data";
import { PLUGINS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import Badge from "@/components/Badge";
import ShowcaseTile from "@/components/ShowcaseTile";
import LicenseModal from "@/components/LicenseModal";
import { ArrowUpRightIcon, CheckIcon, ShieldIcon } from "@/components/icons";

// Featured Products (F4, §7.4) — plugin utama, flow direct-purchase "Beli Lisensi"
// (skip cart, langsung checkout single-item + input lisensi per-domain, §7.9).
// Data placeholder (TODO §12.1 & CMS) — lihat src/lib/data.ts.
function PluginCard({
  product,
  onBeli,
  wide = false,
}: {
  product: Product;
  onBeli: (p: Product) => void;
  wide?: boolean;
}) {
  return (
    <article className="group relative h-full">
      <div className="relative h-full rounded-[2rem] bg-white/5 p-1.5 ring-1 ring-white/10 transition-all duration-700 ease-spring hover:ring-white/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-700 ease-spring group-hover:opacity-100"
          style={{
            background: `radial-gradient(120% 120% at 0% 0%, ${product.accent}26, transparent 55%)`,
          }}
        />
        <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(2rem-0.375rem)] bg-ink-900 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
          <div className={wide ? "flex h-full flex-col md:flex-row" : ""}>
            <ShowcaseTile
              product={product}
              className={
                wide
                  ? "aspect-[16/9] w-full md:aspect-auto md:h-full md:w-[44%] md:shrink-0"
                  : "aspect-[16/10] w-full"
              }
            />

            <div className={wide ? "flex flex-1 flex-col p-6 md:p-8" : "flex flex-1 flex-col p-6 md:p-7"}>
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-pixel text-[9px] uppercase tracking-[0.22em]"
                  style={{ color: product.accent }}
                >
                  {product.tagline}
                </span>
                {product.badge && <Badge label={product.badge} />}
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                {product.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {product.description}
              </p>

              {product.features && (
                <ul className="mt-5 space-y-2">
                  {product.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 text-sm text-white/70"
                    >
                      <CheckIcon size={14} className="shrink-0 text-mango" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
                <div>
                  <p className="font-pixel text-lg text-white">
                    {formatPrice(product.price)}
                  </p>
                  <p className="mt-1 text-[11px] text-white/40">
                    One-time payment · lifetime license
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBeli(product)}
                  className="group/btn inline-flex items-center gap-3 rounded-full bg-mango py-2.5 pl-6 pr-2.5 text-sm font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.03] active:scale-[0.98]"
                >
                  Buy License
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950 text-mango transition-transform duration-700 ease-spring group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5">
                    <ArrowUpRightIcon size={15} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProducts() {
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [flagship, second, third] = PLUGINS;

  return (
    <section id="featured-products" className="bg-ink-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-mango">
                Our specialization
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-5xl">
                RichSon&apos;s core plugins
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-white/50">
              Every plugin ships with a lifetime license bound per-server.
              Click{" "}
              <strong className="text-mango">Buy License</strong> to check out
              directly (no cart) with domain/server binding.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {flagship && (
            <Reveal className="lg:col-span-7">
              <PluginCard product={flagship} onBeli={setModalProduct} />
            </Reveal>
          )}
          {second && (
            <Reveal delay={120} className="lg:col-span-5">
              <PluginCard product={second} onBeli={setModalProduct} />
            </Reveal>
          )}
          {third && (
            <Reveal delay={80} className="lg:col-span-12">
              <PluginCard product={third} onBeli={setModalProduct} wide />
            </Reveal>
          )}
        </div>

        <Reveal delay={100} className="mt-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/55">
            <span className="flex items-center gap-2">
              <ShieldIcon size={16} className="text-mango" />
              1 server / domain license
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon size={15} className="text-mango" />
              Lifetime support &amp; updates
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon size={15} className="text-mango" />
              1-minute setup on Paper/Spigot
            </span>
          </div>
        </Reveal>
      </div>

      <LicenseModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
      />
    </section>
  );
}