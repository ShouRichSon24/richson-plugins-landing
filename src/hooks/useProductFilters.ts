"use client";

// =============================================================================
// HOOK STATE FILTER — logic filter terpisah dari presentasi (ProductSidebar).
// Sidebar cukup menerima state + handler; UI-nya bisa dipindah ke drawer/bottom
// sheet di mobile tanpa mengubah logika di sini (responsive-ready).
// =============================================================================

import { useMemo, useState } from "react";
import type { Product } from "@/lib/data";
import {
  applyFilters,
  countActiveFilters,
  DEFAULT_STATE,
  type FilterState,
  type SortValue,
} from "@/lib/filters";

export interface ProductFilterHandlers {
  setQuery: (value: string) => void;
  setCategory: (value: string) => void;
  toggleTag: (value: string) => void;
  setPrice: (min: number, max: number) => void;
  setVersion: (value: string | null) => void;
  setSort: (value: SortValue) => void;
  reset: () => void;
}

export function useProductFilters(allProducts: Product[]) {
  const [state, setState] = useState<FilterState>(DEFAULT_STATE);

  const filtered = useMemo(
    () => applyFilters(allProducts, state),
    [allProducts, state],
  );

  const handlers: ProductFilterHandlers = {
    setQuery: (query) => setState((s) => ({ ...s, query })),
    setCategory: (category) => setState((s) => ({ ...s, category })),
    toggleTag: (tag) =>
      setState((s) => ({
        ...s,
        tags: s.tags.includes(tag)
          ? s.tags.filter((t) => t !== tag)
          : [...s.tags, tag],
      })),
    setPrice: (min, max) => setState((s) => ({ ...s, price: { min, max } })),
    setVersion: (version) => setState((s) => ({ ...s, version })),
    setSort: (sort) => setState((s) => ({ ...s, sort })),
    reset: () => setState(DEFAULT_STATE),
  };

  return {
    state,
    handlers,
    filtered,
    activeCount: countActiveFilters(state),
  };
}