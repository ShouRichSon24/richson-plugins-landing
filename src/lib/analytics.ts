// F12 — Integrasi analytics (GA4) + event tracking untuk semua CTA landing page.
// Semua event yang dibutuhkan metrik §11 sudah terpasang di komponen.
//
// Setup:
//   1. Salin .env.local.example -> .env.local
//   2. Isi NEXT_PUBLIC_GA_MEASUREMENT_ID dengan ID GA4.
//   Jika env kosong, `track()` menjadi no-op — tidak memblokir build/dev.
//
// PENDING §12: pastikan domain properti GA4 (default vs subdomain) sesuai keputusan final.

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type EventParams = Record<string, string | number | boolean | undefined>;

export function track(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}

export function trackPageView(path: string): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function" && GA_ID) {
    window.gtag("config", GA_ID, { page_path: path });
  }
}

// Event helper per metrik §11
export const trackHeroCta = () =>
  track("hero_cta_click", { cta: "Browse All Products" });

export const trackAddToCart = (productId: string, value: number) =>
  track("add_to_cart", { product_id: productId, value });

export const trackBeliLisensi = (productId: string) =>
  track("beli_lisensi", { product_id: productId });

export const trackDiscord = (source: string) =>
  track("discord_click", { source });

export const trackCheckout = (itemCount: number, value: number) =>
  track("checkout_click", { items: itemCount, value });