// =============================================================================
// DATA PRODUK — PLACEHOLDER (belum terhubung CMS, PRD §1/§10)
//
// TODO §12.1: konfirmasi jumlah & daftar produk siap jual saat launch.
// TODO §12.3: konfirmasi mata uang & payment gateway (berdampak ke format harga).
// TODO CMS:  pindahkan ke headless CMS (Sanity/Strapi) begitu tersedia.
// `glyph` & `accent` dipakai untuk placeholder-art di kartu; hapus saat gambar
// showcase asli dari CMS tersedia (F9 lazy-load via next/image).
// =============================================================================

export type ProductKind = "plugin" | "addon" | "model" | "build";

export interface Product {
  id: string;
  kind: ProductKind;
  name: string;
  tagline: string;
  description: string;
  price: number;
  oldPrice?: number;
  badge?: "New" | "Sale" | "Hot";
  accent: string;
  glyph: string;
  features?: string[];
  addonCategory?: string;
}

export interface TrustedServer {
  name: string;
  avgPlayers: number;
}

export const CURRENCY_PENDING = "USD"; // §12.3 — format harga menunggu keputusan.

export const PRODUCTS: Product[] = [
  // ---------- PLUGIN UTAMA (direct-purchase, F4) ----------
  {
    id: "plugin-tier-honor",
    kind: "plugin",
    name: "Tier & Honor System",
    tagline: "RichSon flagship plugin",
    description:
      "Complete rank progression system — tiers, daily quests, daily rewards, and a PvP honor score. Plug & play on Paper/Spigot with zero hassle.",
    price: 19.99,
    badge: "Hot",
    accent: "#ffeb99",
    glyph: "T",
    features: [
      "12 fully customizable tiers",
      "Integrated quests & daily rewards",
      "PvP honor score with leaderboard",
      "Admin GUI with no third-party plugins",
    ],
  },
  {
    id: "plugin-crates",
    kind: "plugin",
    name: "Crates & Mystery Boxes",
    tagline: "Premium crate system",
    description:
      "Animated crates, key drops from mobs & votes, plus prestige crates with fully adjustable odds. Coming soon — see the roadmap in Docs.",
    price: 14.99,
    accent: "#ffc27a",
    glyph: "C",
    features: [
      "GUI-based crate preview",
      "Editable odds & loot tables",
      "Per-player key binding",
    ],
  },
  {
    id: "plugin-daily-rewards",
    kind: "plugin",
    name: "Daily Rewards & Quests",
    tagline: "Automatic player retention",
    description:
      "Daily streak rewards, weekly quests, and milestones that keep players coming back. Anti-abuse and multi-server sync included.",
    price: 11.99,
    accent: "#ec9a6d",
    glyph: "R",
    features: [
      "Streak & reward calendar",
      "Automatic quest progression",
      "Bungee/Velocity ready",
    ],
  },

  // ---------- ADDON (cart-based, F5) ----------
  {
    id: "addon-custom-gui",
    kind: "addon",
    name: "Custom GUI Pack",
    tagline: "for Tier & Honor System",
    description: "30+ premium GUI templates for every Tier & Honor menu.",
    price: 4.99,
    accent: "#d9626b",
    glyph: "G",
    addonCategory: "Tier & Honor",
  },
  {
    id: "addon-sound-fx",
    kind: "addon",
    name: "Sound & Particle FX",
    tagline: "for Tier & Honor System",
    description: "Cinematic level-ups, particle trails, and full sound design.",
    price: 2.99,
    badge: "Sale",
    oldPrice: 3.99,
    accent: "#c24b6e",
    glyph: "S",
    addonCategory: "Tier & Honor",
  },
  {
    id: "addon-season-pass",
    kind: "addon",
    name: "Season Pass Module",
    tagline: "for Daily Rewards",
    description: "Seasonal battle pass with tiered rewards and border skins.",
    price: 6.99,
    badge: "New",
    accent: "#ffeb99",
    glyph: "P",
    addonCategory: "Rewards",
  },
  {
    id: "addon-drops-booster",
    kind: "addon",
    name: "Drops Booster",
    tagline: "for Crate & Mystery Boxes",
    description: "Boost key drop events, XP, and loot multipliers by time window.",
    price: 3.49,
    accent: "#ffc27a",
    glyph: "B",
    addonCategory: "Crates",
  },
  {
    id: "addon-vote-sync",
    kind: "addon",
    name: "Vote Reward Sync",
    tagline: "for all plugins",
    description: "Sync server listing votes to automatic rewards — no bot needed.",
    price: 4.49,
    accent: "#ec9a6d",
    glyph: "V",
    addonCategory: "All",
  },
  {
    id: "addon-anti-abuse",
    kind: "addon",
    name: "Anti-Abuse Guard",
    tagline: "for Tier & Honor System",
    description: "Rate limiting, dupe protection, and reward exploit detection.",
    price: 5.99,
    badge: "New",
    accent: "#d9626b",
    glyph: "A",
    addonCategory: "Tier & Honor",
  },

  // ---------- MODEL (Could-have, F6 — §12.2) ----------
  {
    id: "model-chibi-pack",
    kind: "model",
    name: "Chibi Adventurer Pack",
    tagline: "Model pack",
    description: "20+ ready-to-use chibi pixel-art models for NPCs & reward crates.",
    price: 7.99,
    oldPrice: 9.99,
    badge: "Sale",
    accent: "#a73169",
    glyph: "M",
  },
  {
    id: "model-mythic-beast",
    kind: "model",
    name: "Mythic Beast Collection",
    tagline: "Model pack",
    description: "12 boss beasts with walk, attack, and death animations.",
    price: 12.99,
    oldPrice: 15.99,
    badge: "Sale",
    accent: "#c24b6e",
    glyph: "M",
  },

  // ---------- BUILD (Could-have, F6 — §12.2) ----------
  {
    id: "build-sky-spawn",
    kind: "build",
    name: "Floating Sky Spawn",
    tagline: "Spawn / lobby",
    description: "Floating island spawn with warp pads and a portal hub.",
    price: 14.99,
    accent: "#ffeb99",
    glyph: "S",
  },
  {
    id: "build-colosseum",
    kind: "build",
    name: "Arena Colosseum",
    tagline: "PvP arena",
    description: "Ready-to-play PvP arena with spectator zone and loot chests.",
    price: 18.99,
    oldPrice: 24.99,
    badge: "Sale",
    accent: "#ffc27a",
    glyph: "A",
  },
];

export const PLUGINS = PRODUCTS.filter((p) => p.kind === "plugin");
export const ADDONS = PRODUCTS.filter((p) => p.kind === "addon");
export const MODELS = PRODUCTS.filter((p) => p.kind === "model");
export const BUILDS = PRODUCTS.filter((p) => p.kind === "build");

export const ADDON_CATEGORIES = [
  "All",
  "Tier & Honor",
  "Crates",
  "Rewards",
];

// §12.1 — daftar server & angka pemain masih placeholder (belum ada data resmi).
export const TRUSTED_SERVERS: TrustedServer[] = [
  { name: "MineSurvival", avgPlayers: 470 },
  { name: "Blockverse", avgPlayers: 1024 },
  { name: "Craftia", avgPlayers: 312 },
  { name: "NetherCore", avgPlayers: 540 },
  { name: "PixelNations", avgPlayers: 860 },
  { name: "EnderCraft", avgPlayers: 233 },
  { name: "SkyBlockID", avgPlayers: 690 },
  { name: "RedstoneRealms", avgPlayers: 421 },
];

export const MARQUEE_ITEMS = [
  "TRUSTED BY 2.5K+ SERVERS",
  "NEW PLUGIN RELEASE",
  "JOIN OUR DISCORD",
  "TIER & HONOR — OUT NOW",
  "LIFETIME LICENSE — 1 PAYMENT",
];

// Links eksternal placeholder — ganti dengan URL final komunitas/brand.
export const SOCIAL_LINKS = {
  discord: "https://discord.gg/richson",
  twitter: "https://twitter.com/richsonplugins",
  instagram: "https://instagram.com/richsonplugins",
  youtube: "https://youtube.com/@richsonplugins",
};