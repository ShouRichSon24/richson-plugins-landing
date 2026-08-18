"use client";

import { useState } from "react";
import type { Product } from "@/lib/data";
import { ADDONS, ADDON_CATEGORIES } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { trackAddToCart } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import Badge from "@/components/Badge";
import ShowcaseTile from "@/components/ShowcaseTile";
import { CheckIcon, PlusIcon } from "@/components/icons";

function AddonCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, 1);
    setAdded(true);
    trackAddToCart(product.id, product.price);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group relative h-full">
      <div className="relative h-full rounded-[1.75rem] bg-white/5 p-1.5 ring-1 ring-white/10 transition-all duration-700 ease-spring hover:ring-white/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 transition-opacity duration-700 ease-spring group-hover:opacity-100"
          style={{
            background: `radial-gradient(120% 120% at 100% 0%, ${product.accent}22, transparent 55%)`,
          }}
        />
        <div className="relative overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-ink-900 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
          <div className="relative">
            <ShowcaseTile product={product} className="aspect-[4/3] w-full" />
            {product.badge && (
              <Badge label={product.badge} className="absolute left-3 top-3" />
            )}
          </div>

          <div className="flex flex-col p-5">
            <span
              className="font-pixel text-[8px] uppercase tracking-[0.2em]"
              style={{ color: product.accent }}
            >
              {product.tagline}
            </span>
            <h3 className="mt-2 font-display text-lg font-bold text-white">
              {product.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/50">
              {product.description}
            </p>

            <div className="mt-auto flex items-end justify-between gap-3 pt-5">
              <div>
                <p className="font-pixel text-sm text-white">
                  {formatPrice(product.price)}
                </p>
                {product.oldPrice && (
                  <p className="text-xs text-white/35 line-through">
                    {formatPrice(product.oldPrice)}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleAdd}
                aria-label={`Add ${product.name} to cart`}
                className={cn(
                  "group/btn inline-flex items-center gap-2.5 rounded-full py-2.5 pl-5 pr-2.5 text-sm font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.04] active:scale-[0.97]",
                  added ? "bg-mango" : "bg-coral",
                )}
              >
                {added ? "Added" : "Add to Cart"}
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-700 ease-spring",
                    added ? "bg-mango text-ink-950" : "bg-ink-950 text-coral",
                  )}
                >
                  {added ? (
                    <CheckIcon size={15} />
                  ) : (
                    <PlusIcon size={15} />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function AddonsGrid() {
  const [category, setCategory] = useState<string>("All");
  const filtered =
    category === "All"
      ? ADDONS
      : ADDONS.filter((a) => a.addonCategory === category);

  return (
    <section id="addons" className="bg-ink-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-coral">
                Addons
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-5xl">
                Expansions &amp; add-on packs
              </h2>
              <p className="mt-3 max-w-lg text-white/50">
                Complements for your plugins — safe to collect in the cart and
                check out together.
              </p>
            </div>

            {/* Category filter */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter add-on category">
              {ADDON_CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-all duration-500 ease-spring",
                    category === c
                      ? "bg-coral text-ink-950"
                      : "border border-white/10 bg-white/5 text-white/60 hover:border-coral/50 hover:text-white",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((addon, i) => (
            <Reveal key={addon.id} delay={(i % 4) * 70}>
              <AddonCard product={addon} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}