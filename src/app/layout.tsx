import type { Metadata } from "next";
import { Archivo_Black, Plus_Jakarta_Sans, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import MiniCartDrawer from "@/components/MiniCartDrawer";
import Analytics from "@/components/Analytics";
import { MARQUEE_ITEMS } from "@/lib/data";

// F10 — SEO meta tag sesuai brand RichSon.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});
const archivo = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-fallback",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://richsonplugins.example.com"), // TODO: replace with final domain
  title: "RichSon Plugins — Premium Plugins, Addons & Builds for Minecraft Servers",
  description:
    "Premium plugins, addons, models, and builds for Minecraft Paper/Spigot servers. One-time lifetime license, free updates, full documentation.",
  keywords: [
    "minecraft plugin",
    "minecraft addon",
    "paper plugin",
    "spigot plugin",
    "minecraft server",
    "RichSon Plugins",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "RichSon Plugins",
    title: "RichSon Plugins — Premium Plugins for Minecraft Servers",
    description:
      "Plugins, addons, models & builds ready to install for your Minecraft server. Lifetime license, free updates.",
    images: [
      {
        url: "/hero_section.png",
        width: 333,
        height: 548,
        alt: "RichSon Plugins — adventurer character",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RichSon Plugins — Premium Plugins for Minecraft Servers",
    description:
      "Plugins, addons, models & builds ready to install for your Minecraft server. Lifetime license, free updates.",
    images: ["/hero_section.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${pressStart.variable} ${archivo.variable}`}
    >
      {/* Clash Display (display font premium) — Fontshare CDN.
          React 19 hoists <link rel="stylesheet"> ke <head> secara otomatis. */}
      <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
      />
      <body>
        <CartProvider>
          <Analytics />
          {/* Film-grain dekoratif, fixed & pointer-events-none (skill §6) */}
          <div
            aria-hidden="true"
            className="noise-overlay pointer-events-none fixed inset-0 z-30 opacity-[0.05] mix-blend-overlay"
          />
          {/* Marquee atas halaman — non-sticky, di atas navbar (PRD §5.7) */}
          <Marquee
            items={MARQUEE_ITEMS}
            className="relative border-b border-white/10 bg-ink-950 text-mango"
          />
          <Navbar />
          <main id="main" className="overflow-x-clip">
            {children}
          </main>
          <Footer />
          <MiniCartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}