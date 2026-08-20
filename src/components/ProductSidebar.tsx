"use client";

// =============================================================================
// PRODUCT SIDEBAR — komponen presentasional murni (tanpa logika filter).
// State & handler dikirim dari luar (hook useProductFilters), sehingga komponen
// ini aman dipindah ke drawer/bottom-sheet di mobile tanpa refactor (PRD: pisah
// logic dari presentasi).
//
// Reference sidebar 165px → di-skala ke 240px (faktor ≈1.45). Gaya memakai
// brand palette: dark base + satu accent (plum) untuk state aktif.
// =============================================================================

import { useRef, useState } from "react";
import type { Product } from "@/lib/data";
import {
  CATEGORIES,
  getReviewCount,
  MC_VERSIONS,
  PRICE_BOUNDS,
  SORT_OPTIONS,
  TAG_OPTIONS,
  type FilterState,
  type SortValue,
} from "@/lib/filters";
import type { ProductFilterHandlers } from "@/hooks/useProductFilters";
import { cn } from "@/lib/utils";
import ShowcaseTile from "@/components/ShowcaseTile";
import { ChevronDownIcon, SearchIcon } from "@/components/icons";

// ---------------------------------------------------------------------------
// Section collapsible (header + isi)
// ---------------------------------------------------------------------------

function Section({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="text-[13px] font-semibold text-white">{label}</span>
        <ChevronDownIcon
          size={14}
          className={cn(
            "shrink-0 text-white/40 transition-transform duration-500 ease-spring",
            !open && "-rotate-90",
          )}
        />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Search
// ---------------------------------------------------------------------------

function SearchField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="h-9 w-full rounded-lg border border-white/10 bg-white/5 pl-3 pr-9 text-[13px] text-white placeholder:text-white/35 transition-colors duration-500 ease-spring focus:border-plum/60 focus:bg-white/10 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      <SearchIcon
        size={15}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/35"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Pill chips (category single-select / tags multi-select)
// ---------------------------------------------------------------------------

function Pill({
  active,
  onClick,
  children,
  count,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-500 ease-spring",
        active
          ? "bg-plum text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset]"
          : "border border-white/10 bg-white/5 text-white/55 hover:border-plum/40 hover:text-white",
      )}
    >
      {children}
      {typeof count === "number" && (
        <span
          className={cn(
            "text-[10px]",
            active ? "text-white/60" : "text-white/30",
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Dual-range slider (Price)
// ---------------------------------------------------------------------------

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

function PriceSlider({
  value,
  onChange,
}: {
  value: { min: number; max: number };
  onChange: (min: number, max: number) => void;
}) {
  const { min, max } = PRICE_BOUNDS;
  const step = 1;
  const trackRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<"min" | "max" | null>(null);

  const pct = (v: number) => ((v - min) / (max - min)) * 100;

  const valueFromX = (clientX: number) => {
    const rect = trackRef.current!.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const raw = min + ratio * (max - min);
    return Math.round(raw / step) * step;
  };

  const apply = (thumb: "min" | "max", v: number) => {
    const nextMin = thumb === "min" ? clamp(v, min, value.max - step) : value.min;
    const nextMax = thumb === "max" ? clamp(v, value.min + step, max) : value.max;
    onChange(nextMin, nextMax);
  };

  return (
    <div>
      <div className="px-1">
        <div
          ref={trackRef}
          className="relative h-6 cursor-pointer select-none touch-none"
          onPointerDown={(e) => {
            const v = valueFromX(e.clientX);
            const toMin = Math.abs(v - value.min);
            const toMax = Math.abs(v - value.max);
            const thumb = toMin <= toMax ? "min" : "max";
            apply(thumb, v);
            setDrag(thumb);
            trackRef.current?.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!drag) return;
            apply(drag, valueFromX(e.clientX));
          }}
          onPointerUp={() => setDrag(null)}
          onPointerCancel={() => setDrag(null)}
        >
          {/* track */}
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 rounded-full bg-plum/80"
              style={{
                left: `${pct(value.min)}%`,
                right: `${100 - pct(value.max)}%`,
              }}
            />
          </div>

          {/* min thumb */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Minimum price"
            aria-valuemin={min}
            aria-valuemax={value.max - step}
            aria-valuenow={value.min}
            aria-valuetext={`$${value.min}`}
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-plum bg-white shadow-md transition-transform duration-150 ease-snappy hover:scale-110 focus-visible:outline-none"
            style={{ left: `${pct(value.min)}%`, zIndex: drag === "min" ? 3 : 1 }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                e.preventDefault();
                apply("min", value.min - step);
              } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                e.preventDefault();
                apply("min", value.min + step);
              } else if (e.key === "Home") {
                e.preventDefault();
                apply("min", min);
              } else if (e.key === "End") {
                e.preventDefault();
                apply("min", value.max - step);
              }
            }}
          />

          {/* max thumb */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Maximum price"
            aria-valuemin={value.min + step}
            aria-valuemax={max}
            aria-valuenow={value.max}
            aria-valuetext={`$${value.max}`}
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-plum bg-white shadow-md transition-transform duration-150 ease-snappy hover:scale-110 focus-visible:outline-none"
            style={{ left: `${pct(value.max)}%`, zIndex: drag === "max" ? 3 : 2 }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                e.preventDefault();
                apply("max", value.max - step);
              } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                e.preventDefault();
                apply("max", value.max + step);
              } else if (e.key === "Home") {
                e.preventDefault();
                apply("max", value.min + step);
              } else if (e.key === "End") {
                e.preventDefault();
                apply("max", max);
              }
            }}
          />
        </div>
      </div>

      {/* labels */}
      <div className="mt-2 flex items-center justify-between text-[11px] text-white/45">
        <span>${value.min}</span>
        <span>${value.max}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stepped slider (Minecraft Version) — single-select
// ---------------------------------------------------------------------------

function VersionSlider({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (v: string | null) => void;
}) {
  const selectedIndex = value ? MC_VERSIONS.indexOf(value) : -1;

  return (
    <div>
      <div className="relative px-0.5">
        {/* track */}
        <div className="absolute inset-x-0 top-[7px] h-1 rounded-full bg-white/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-plum/80"
            style={{
              width: `${selectedIndex < 0 ? 0 : (selectedIndex / (MC_VERSIONS.length - 1)) * 100}%`,
            }}
          />
        </div>
        {/* dots */}
        <div className="relative flex justify-between">
          {MC_VERSIONS.map((v, i) => {
            const active = selectedIndex === i;
            return (
              <button
                key={v}
                type="button"
                onClick={() => onChange(active ? null : v)}
                aria-label={`Minecraft version ${v}${active ? " (selected)" : ""}`}
                aria-pressed={active}
                className={cn(
                  "h-[15px] w-4 rounded-full transition-all duration-500 ease-spring",
                  active
                    ? "bg-plum shadow-[0_0_10px_rgba(167,49,105,0.6)]"
                    : "bg-white/25 hover:bg-white/45",
                )}
              />
            );
          })}
        </div>
      </div>

      {/* version labels */}
      <div className="mt-2.5 flex justify-between">
        {MC_VERSIONS.map((v, i) => (
          <span
            key={v}
            className={cn(
              "text-[10px] tabular-nums transition-colors duration-300",
              selectedIndex === i ? "text-white" : "text-white/40",
            )}
          >
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sort dropdown
// ---------------------------------------------------------------------------

function SortSelect({
  value,
  onChange,
}: {
  value: SortValue;
  onChange: (v: SortValue) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortValue)}
        aria-label="Sort products by"
        className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-white/5 pl-3 pr-9 text-[13px] text-white outline-none transition-colors duration-500 ease-spring focus:border-plum/60 focus:bg-white/10 [&>option]:bg-ink-900"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        size={14}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/40"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Popular products list
// ---------------------------------------------------------------------------

function PopularList({
  products,
  onSelect,
}: {
  products: Product[];
  onSelect: (p: Product) => void;
}) {
  return (
    <ul className="space-y-1">
      {products.map((p) => (
        <li key={p.id}>
          <button
            type="button"
            onClick={() => onSelect(p)}
            className="group flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left transition-colors duration-300 ease-spring hover:bg-white/5"
          >
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg">
              <ShowcaseTile
                product={p}
                className="h-full w-full"
                glyphClassName="text-xl"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-medium text-white/90 group-hover:text-white">
                {p.name}
              </span>
              <span className="mt-0.5 block text-[11px] text-white/40">
                ${p.price.toFixed(2)} · {getReviewCount(p)} reviews
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Sidebar utama
// ---------------------------------------------------------------------------

export interface ProductSidebarProps {
  state: FilterState;
  handlers: ProductFilterHandlers;
  popular: Product[];
  onSelectProduct?: (p: Product) => void;
  className?: string;
}

export default function ProductSidebar({
  state,
  handlers,
  popular,
  onSelectProduct,
  className,
}: ProductSidebarProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    search: true,
    category: true,
    price: true,
    tags: true,
    version: true,
    sort: true,
    popular: true,
  });

  const toggle = (key: string) =>
    setOpenSections((s) => ({ ...s, [key]: !s[key] }));

  return (
    <aside
      className={cn(
        "w-full rounded-2xl border border-white/10 bg-ink-900 p-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)] md:p-4",
        className,
      )}
      aria-label="Product filters"
    >
      <div className="space-y-6">
        <Section label="Search" open={openSections.search} onToggle={() => toggle("search")}>
          <SearchField value={state.query} onChange={handlers.setQuery} />
        </Section>

        <Section
          label="Category"
          open={openSections.category}
          onToggle={() => toggle("category")}
        >
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Category">
            {CATEGORIES.map((c) => (
              <Pill
                key={c}
                active={state.category === c}
                onClick={() => handlers.setCategory(c)}
              >
                {c}
              </Pill>
            ))}
          </div>
        </Section>

        <Section
          label="Price"
          open={openSections.price}
          onToggle={() => toggle("price")}
        >
          <PriceSlider
            value={state.price}
            onChange={(min, max) => handlers.setPrice(min, max)}
          />
        </Section>

        <Section
          label="Tags"
          open={openSections.tags}
          onToggle={() => toggle("tags")}
        >
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Tags">
            {TAG_OPTIONS.map((t) => (
              <Pill
                key={t}
                active={state.tags.includes(t)}
                onClick={() => handlers.toggleTag(t)}
              >
                {t}
              </Pill>
            ))}
          </div>
        </Section>

        <Section
          label="Minecraft Version"
          open={openSections.version}
          onToggle={() => toggle("version")}
        >
          <VersionSlider value={state.version} onChange={handlers.setVersion} />
        </Section>

        <Section
          label="Sort by"
          open={openSections.sort}
          onToggle={() => toggle("sort")}
        >
          <SortSelect value={state.sort} onChange={handlers.setSort} />
        </Section>

        <Section
          label="Popular Products"
          open={openSections.popular}
          onToggle={() => toggle("popular")}
        >
          <PopularList
            products={popular}
            onSelect={(p) => onSelectProduct?.(p)}
          />
        </Section>
      </div>
    </aside>
  );
}