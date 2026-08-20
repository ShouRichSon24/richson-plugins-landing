"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/data";
import { BUILDS, MODELS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { trackAddToCart } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import Badge from "@/components/Badge";
import ShowcaseTile from "@/components/ShowcaseTile";
import {
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  PlusIcon,
} from "@/components/icons";

// =============================================================================
// MODELS & BUILDS — status Could-have (F6, PRD §7.6–§7.7).
// PENDING §12.2: keputusan bisnis apakah section ini aktif saat launch.
// Spec sudah disiapkan penuh sesuai PRD; aktifkan/hapus di src/app/page.tsx.
// =============================================================================

function ModelCard({ product }: { product: Product }) {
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
        <div className="relative overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-ink-900">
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
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950 text-coral transition-transform duration-700 ease-spring group-hover/btn:translate-x-0.5">
                  {added ? <CheckIcon size={15} /> : <PlusIcon size={15} />}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

// ----- Build detail modal (§7.7) — pilihan Stable/Dev + info lisensi -----
export function BuildModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [variant, setVariant] = useState<"stable" | "dev">("stable");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = product ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="build-modal-title"
    >
      <div
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-xl"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg rounded-[2rem] bg-white/5 p-1.5 ring-1 ring-white/10">
        <div className="rounded-[calc(2rem-0.375rem)] bg-ink-900 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-pixel text-[9px] uppercase tracking-[0.22em] text-mango">
                {product.tagline}
              </p>
              <h3
                id="build-modal-title"
                className="mt-2 font-display text-2xl font-bold text-white"
              >
                {product.name}
              </h3>
              <p className="mt-1 text-sm text-white/50">
                {formatPrice(product.price)} · one-time payment
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-500 ease-spring hover:text-white"
            >
              <CloseIcon size={18} />
            </button>
          </div>

          {!done ? (
            <>
              <div className="mt-6">
                <p className="text-sm font-semibold text-white/90">
                  Choose build version
                </p>
                <div
                  className="mt-3 grid grid-cols-2 gap-2 rounded-2xl bg-white/5 p-1.5"
                  role="radiogroup"
                  aria-label="Build version"
                >
                  {(["stable", "dev"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      role="radio"
                      aria-checked={variant === v}
                      onClick={() => setVariant(v)}
                      className={cn(
                        "rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-500 ease-spring",
                        variant === v
                          ? "bg-mango text-ink-950"
                          : "text-white/60 hover:text-white",
                      )}
                    >
                      {v === "stable" ? "Stable build" : "Dev build"}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-white/45">
                  {variant === "stable"
                    ? "Stable release — recommended for production servers."
                    : "Experimental build — newest features, higher bug risk."}
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-white/5 p-4 text-xs leading-relaxed text-white/50">
                <p className="flex items-start gap-2">
                  <DownloadIcon size={15} className="mt-0.5 shrink-0 text-mango" />
                  After purchase, files are available in the member portal.
                  Builds require a license per server/domain (PRD §7.9).
                  <br />
                  <span className="text-mango">
                    (Stub — download &amp; licensing pending decision
                    §12.2/§12.4.)
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDone(true)}
                className="group mt-6 inline-flex w-full items-center justify-between rounded-full bg-mango py-3 pl-6 pr-3 text-base font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.01] active:scale-[0.98]"
              >
                <span>Buy &amp; Download</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-950 text-mango transition-transform duration-700 ease-spring group-hover:translate-x-0.5">
                  <DownloadIcon size={16} />
                </span>
              </button>
            </>
          ) : (
            <div className="py-6 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mango/15 text-mango">
                <CheckIcon size={30} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Order recorded
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                {product.name} ({variant === "stable" ? "Stable" : "Dev"}) will
                be downloadable once payment is processed.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white/80 transition-all duration-500 ease-spring hover:border-white/40 hover:text-white"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ModelsGrid() {
  return (
    <section id="models" className="bg-ink-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-plum">
                Models
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-5xl">
                Ready-to-use model packs
              </h2>
              <p className="mt-3 max-w-lg text-white/50">
                Pixel-art models for NPCs, reward crates, and bosses — just
                drop them in, no modeling needed.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MODELS.map((m, i) => (
            <Reveal key={m.id} delay={(i % 4) * 70}>
              <ModelCard product={m} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BuildsGrid() {
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  return (
    <section id="builds" className="bg-ink-950 pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-pixel text-[9px] uppercase tracking-[0.2em] text-berry">
                Builds
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-5xl">
                Ready-to-install spawns, arenas &amp; structures
              </h2>
              <p className="mt-3 max-w-lg text-white/50">
                Import-ready world files + plugin support. View details to
                choose between stable and dev builds.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {BUILDS.map((b, i) => (
            <Reveal key={b.id} delay={i * 90}>
              <article className="group relative h-full">
                <div className="relative h-full rounded-[1.75rem] bg-white/5 p-1.5 ring-1 ring-white/10 transition-all duration-700 ease-spring hover:ring-white/25">
                  <div className="relative overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-ink-900">
                    <div className="relative">
                      <ShowcaseTile
                        product={b}
                        className="aspect-[16/8] w-full"
                      />
                      {b.badge && (
                        <Badge label={b.badge} className="absolute left-3 top-3" />
                      )}
                    </div>
                    <div className="flex flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="font-pixel text-[8px] uppercase tracking-[0.2em]"
                          style={{ color: b.accent }}
                        >
                          {b.tagline}
                        </span>
                        <p className="font-pixel text-sm text-white">
                          {formatPrice(b.price)}
                        </p>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        {b.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/50">
                        {b.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => setModalProduct(b)}
                        className="group/btn mt-6 inline-flex items-center justify-between rounded-full border border-white/15 py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white transition-all duration-500 ease-spring hover:border-mango/60 hover:text-mango"
                      >
                        View Details
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white transition-transform duration-700 ease-spring group-hover/btn:translate-x-0.5">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <BuildModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
      />
    </section>
  );
}