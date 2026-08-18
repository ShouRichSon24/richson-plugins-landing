"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackPageView } from "@/lib/analytics";

// F12 — injeksi GA4 + page view tracking per rute.
// Aktif hanya jika NEXT_PUBLIC_GA_MEASUREMENT_ID diisi (.env.local).
// Semua event CTA terpusat di src/lib/analytics.ts.
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    if (!GA_ID) return;

    if (!window.gtag) {
      window.dataLayer = window.dataLayer ?? [];
      const gtag = (...args: unknown[]) => {
        window.dataLayer!.push(args);
      };
      window.gtag = gtag;
      gtag("js", new Date());

      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    }

    trackPageView(pathname);
  }, [pathname]);

  return null;
}