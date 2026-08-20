"use client";

// =============================================================================
// PRODUCT CATALOG — halaman /products sebagai katalog terfilter.
// Menggabungkan ProductSidebar (presentasi) + useProductFilters (logic) +
// grid hasil filter. Kartu memakai ulang pola brand & modal yang sudah ada.
// =============================================================================

import { useState } from "react";
import type { Product } from "@/lib/data";
import { PRODUCTS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { getPopularProducts } from "@/lib/filters";
import { useProductFilters } from "@/hooks/useProductFilters";
import { useCart } from "@/context/CartContext";
import { trackAddToCart } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import ProductSidebar from "@/components/ProductSidebar";
import Reveal from "@/components/Reveal";
import Badge from "@/components/Badge";
import ShowcaseTile from "@/components/ShowcaseTile";
import LicenseModal from "@/components/LicenseModal";
import { BuildModal } from "@/components/ModelsBuilds";
import { CheckIcon, PlusIcon } from "@/components/icons";

// ---------------------------------------------------------------------------
// Kartu katalog seragam — CTA menyesuaikan jenis produk
// ---------------------------------------------------------------------------

function CatalogCard({
  product,
  onBuyLicense,
  onViewBuild,
}: {
  product: Product;
  onBuyLicense: (p: Product) => void;
  onViewBuild: (p: Product) => void;
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const isPlugin = product.kind === "plugin";
  const isBuild = product.kind === "build";

  const handleAdd = () => {
    addToCart(product, 1);
    setAdded(true);
    trackAddToCart(product.id, product.price);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group relative h-full">
      <div className="relative h-full rounded-[1.75rem] bg-white/5 p-1.5 ring-1 ring-white/10 transition-all duration-700 ease-spring hover:ring-white/25">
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
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/50">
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

              {isPlugin ? (
                <button
                  type="button"
                  onClick={() => onBuyLicense(product)}
                  aria-label={`Buy license for ${product.name}`}
                  className="group/btn inline-flex items-center gap-2.5 rounded-full py-2.5 pl-5 pr-2.5 text-sm font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.04] active:scale-[0.97] bg-mango"
                >
                  Buy License
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950 text-mango transition-transform duration-700 ease-spring group-hover/btn:translate-x-0.5">
                    →
                  </span>
                </button>
              ) : isBuild ? (
                <button
                  type="button"
                  onClick={() => onViewBuild(product)}
                  aria-label={`View details for ${product.name}`}
                  className="group/btn inline-flex items-center gap-2.5 rounded-full border border-white/15 py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white transition-all duration-500 ease-spring hover:border-mango/60 hover:text-mango"
                >
                  View Details
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white transition-transform duration-700 ease-spring group-hover/btn:translate-x-0.5">
                    →
                  </span>
                </button>
              ) : (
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
                    {added ? <CheckIcon size={15} /> : <PlusIcon size={15} />}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Halaman katalog
// ---------------------------------------------------------------------------

export default function ProductCatalog() {
  const { state, handlers, filtered, activeCount } = useProductFilters(PRODUCTS);
  const [licenseProduct, setLicenseProduct] = useState<Product | null>(null);
  const [buildProduct, setBuildProduct] = useState<Product | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 md:px-6 md:pt-14">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar filter — sticky di desktop */}
        <div className="lg:w-[248px] lg:shrink-0">
          <div className="lg:sticky lg:top-24">
            <ProductSidebar
              state={state}
              handlers={handlers}
              popular={getPopularProducts(PRODUCTS)}
              onSelectProduct={(p) =>
                p.kind === "build"
                  ? setBuildProduct(p)
                  : p.kind === "plugin"
                    ? setLicenseProduct(p)
                    : undefined
              }
            />
          </div>
        </div>

        {/* Hasil filter */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-pixel text-[9px] uppercase tracking-[0.2em] text-mango">
                Catalog
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                {filtered.length} product{filtered.length === 1 ? "" : "s"}
              </h2>
            </div>

            {activeCount > 0 && (
              <button
                type="button"
                onClick={handlers.reset}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/70 transition-all duration-500 ease-spring hover:border-mango/50 hover:text-mango"
              >
                Reset filters ({activeCount})
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-12 text-center">
              <p className="font-display text-2xl font-bold text-white">
                No products match your filters
              </p>
              <p className="mt-3 text-sm text-white/50">
                Try adjusting the price range, category, or removing some tags.
              </p>
              <button
                type="button"
                onClick={handlers.reset}
                className="mt-6 rounded-full bg-mango px-6 py-2.5 text-sm font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.03]"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product, i) => (
                <Reveal key={product.id} delay={(i % 3) * 70}>
                  <CatalogCard
                    product={product}
                    onBuyLicense={setLicenseProduct}
                    onViewBuild={setBuildProduct}
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>

      <LicenseModal
        product={licenseProduct}
        onClose={() => setLicenseProduct(null)}
      />
      <BuildModal
        product={buildProduct}
        onClose={() => setBuildProduct(null)}
      />
    </div>
  );
}