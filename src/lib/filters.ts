// =============================================================================
// LOGIC FILTER PRODUK — murni (tanpa React), dipisah dari presentasi.
// Dipakai oleh hook useProductFilters (state) & komponen ProductSidebar (UI).
// Data masih placeholder (PRD §12.1 & CMS); heuristic di sini menyesuaikan.
// =============================================================================

import type { Product } from "@/lib/data";

// ---------- Tipe & konstanta ----------

export type SortValue =
  | "relevance"
  | "newest"
  | "oldest"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc";

export interface FilterState {
  query: string;
  category: string; // "All" atau salah satu dari CATEGORIES
  tags: string[];
  price: { min: number; max: number };
  version: string | null; // null = Any
  sort: SortValue;
}

export const CATEGORIES = ["All", "Plugins", "Addons", "Models", "Builds"];

export const MC_VERSIONS = ["1.8", "1.12", "1.16", "1.20", "1.21"];

export const PRICE_BOUNDS = { min: 0, max: 20 };

export const SORT_OPTIONS: { value: SortValue; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A-Z" },
  { value: "name-desc", label: "Name: Z-A" },
];

// Tags dipetakan via keyword matcher ke metadata produk (placeholder).
// TODO §12.1: ganti dengan field `tags` asli dari CMS saat tersedia.
export const TAG_OPTIONS = [
  "PvP",
  "Rewards",
  "Quests",
  "Crates",
  "Anti-Abuse",
  "Models",
  "Builds",
  "Lobby",
];

export const DEFAULT_STATE: FilterState = {
  query: "",
  category: "All",
  tags: [],
  price: { ...PRICE_BOUNDS },
  version: null,
  sort: "relevance",
};

// ---------- Predikat ----------

function productHasTag(p: Product, tag: string): boolean {
  const hay = `${p.name} ${p.tagline} ${p.description} ${
    p.features?.join(" ") ?? ""
  }`.toLowerCase();
  switch (tag) {
    case "PvP":
      return hay.includes("pvp") || hay.includes("honor") || hay.includes("arena");
    case "Rewards":
      return (
        hay.includes("reward") ||
        hay.includes("streak") ||
        hay.includes("vot") ||
        hay.includes("key drop")
      );
    case "Quests":
      return hay.includes("quest") || hay.includes("milestone");
    case "Crates":
      return (
        hay.includes("crate") ||
        hay.includes("mystery") ||
        hay.includes("loot")
      );
    case "Anti-Abuse":
      return hay.includes("anti") || hay.includes("exploit") || hay.includes("dupe");
    case "Models":
      return p.kind === "model";
    case "Builds":
      return p.kind === "build";
    case "Lobby":
      return hay.includes("spawn") || hay.includes("lobby") || hay.includes("hub");
    default:
      return false;
  }
}

// Versi Minecraft: plugin modern butuh 1.16+; model/build versi-agnostik.
// TODO §12.1: ganti dengan data versi per produk dari CMS.
function productSupportsVersion(p: Product, version: string): boolean {
  if (p.kind === "model" || p.kind === "build") return true;
  const n = parseFloat(version);
  return p.kind === "plugin" ? n >= 1.16 : true;
}

// ---------- Aplikasi filter + sort ----------

export function applyFilters(products: Product[], state: FilterState): Product[] {
  const q = state.query.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (state.category !== "All" && p.kind !== state.category) return false;
    if (p.price < state.price.min || p.price > state.price.max) return false;
    if (state.version && !productSupportsVersion(p, state.version)) return false;
    if (
      state.tags.length > 0 &&
      !state.tags.every((t) => productHasTag(p, t))
    ) {
      return false;
    }
    if (q) {
      const fields = [p.name, p.tagline, p.description, ...(p.features ?? [])];
      if (!fields.some((s) => s.toLowerCase().includes(q))) return false;
    }
    return true;
  });

  const arr = [...filtered];
  switch (state.sort) {
    case "price-asc":
      arr.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      arr.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      arr.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      arr.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "newest":
      arr.sort((a, b) => Number(b.badge === "New") - Number(a.badge === "New"));
      break;
    case "oldest":
      arr.sort((a, b) => Number(a.badge === "New") - Number(b.badge === "New"));
      break;
    default:
      break; // relevance = urutan data asli
  }
  return arr;
}

// ---------- Data turunan untuk sidebar ----------

// Popular products: plugin utama dulu, lalu sisanya yang ber-badge. Placeholder.
export function getPopularProducts(products: Product[], limit = 5): Product[] {
  const plugins = products.filter((p) => p.kind === "plugin");
  const rest = products.filter((p) => p.kind !== "plugin");
  const withBadge = rest.filter((p) => p.badge);
  const others = rest.filter((p) => !p.badge);
  return [...plugins, ...withBadge, ...others].slice(0, limit);
}

// Jumlah review placeholder (deterministik per id). TODO §12.1: data asli.
export function getReviewCount(product: Product): number {
  let h = 0;
  for (const c of product.id) h = (h * 31 + c.charCodeAt(0)) % 997;
  return 24 + (h % 140);
}

export function countActiveFilters(state: FilterState): number {
  let n = 0;
  if (state.query.trim()) n += 1;
  if (state.category !== "All") n += 1;
  if (state.tags.length) n += 1;
  if (state.version) n += 1;
  if (state.price.min !== PRICE_BOUNDS.min || state.price.max !== PRICE_BOUNDS.max)
    n += 1;
  if (state.sort !== "relevance") n += 1;
  return n;
}