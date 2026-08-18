import { cn } from "@/lib/utils";

interface DiagonalBandsProps {
  className?: string;
}

// Pola 4 pita diagonal solid (PRD §5.4 & §5.4.1) — HANYA dipakai di Hero & Footer.
// - Murni blok solid hard-edge (polygon), BUKAN gradient/blend halus.
// - Koordinat desktop: 12–14% shift per garis (exact match referensi).
// - Variant mobile: kemiringan lebih curam (~18–20%) agar diagonal tetap terasa
//   di aspect ratio persegi layar sempit (catatan responsif §5.4.1).
export default function DiagonalBands({ className }: DiagonalBandsProps) {
  return (
    <div aria-hidden="true" className={cn("absolute inset-0", className)}>
      <svg
        className="hidden h-full w-full md:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polygon points="0,0 17,0 29,100 0,100" fill="#d9626b" />
        <polygon points="17,0 56,0 43,100 29,100" fill="#ec9a6d" />
        <polygon points="56,0 68,0 82,100 43,100" fill="#ffc27a" />
        <polygon points="68,0 100,0 100,100 82,100" fill="#ffeb99" />
      </svg>
      <svg
        className="h-full w-full md:hidden"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polygon points="0,0 16,0 35,100 0,100" fill="#d9626b" />
        <polygon points="16,0 55,0 37,100 35,100" fill="#ec9a6d" />
        <polygon points="55,0 63,0 82,100 37,100" fill="#ffc27a" />
        <polygon points="63,0 100,0 100,100 82,100" fill="#ffeb99" />
      </svg>
    </div>
  );
}