import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ShowcaseTileProps {
  product: Product;
  className?: string;
  glyphClassName?: string;
}

// Placeholder-art untuk kartu produk.
// PENDING: ganti dengan gambar showcase asli dari CMS (F9 lazy-load).
// Desain: tile gelap + glow aksen + strip diagonal warna aksen + glyph pixel.
// NOTE: gradient di kartu produk BOLEH (aturan "tanpa gradient" hanya untuk
// pola pita diagonal Hero/Footer, PRD §5.4).
export default function ShowcaseTile({
  product,
  className,
  glyphClassName,
}: ShowcaseTileProps) {
  const { accent, glyph, kind } = product;

  const kindLabel: Record<Product["kind"], string> = {
    plugin: "PLUGIN",
    addon: "ADDON",
    model: "MODEL",
    build: "BUILD",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-ink-800",
        className,
      )}
      aria-hidden="true"
    >
      {/* pixel grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:22px_22px]" />
      {/* radial accent glow */}
      <div
        className="absolute -right-10 -top-12 h-48 w-48 rounded-full opacity-30 blur-3xl"
        style={{ background: accent }}
      />
      {/* diagonal accent strip (bottom) */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0 74%, 100% 56%, 100% 100%, 0 100%)",
          background: `linear-gradient(120deg, transparent 15%, ${accent} 140%)`,
          opacity: 0.92,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0 74%, 100% 56%, 100% 100%, 0 100%)",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.14), transparent 40%)",
        }}
      />
      {/* glyph */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={cn(
            "font-display text-6xl font-bold text-white/85 md:text-7xl",
            glyphClassName,
          )}
          style={{ textShadow: `0 0 36px ${accent}66` }}
        >
          {glyph}
        </span>
      </div>
      {/* kind chip */}
      <div className="absolute bottom-3 left-3">
        <span
          className="rounded-md px-2 py-1 font-pixel text-[9px] uppercase tracking-[0.18em]"
          style={{ background: accent, color: "#0a0a0a" }}
        >
          {kindLabel[kind]}
        </span>
      </div>
      {/* top-right pixel dot */}
      <span className="absolute right-3 top-3 h-1.5 w-1.5" style={{ background: accent }} />
    </div>
  );
}