import type { ReactNode } from "react";
import FooterVideo from "@/components/FooterVideo";

// Layout split 2 kolom untuk halaman auth (PRD §4.1):
// - Kiri: panel form (AuthCard), rata tengah vertikal, 1 garis aksen brand di tepi.
// - Kanan: vid_footer.mp4 full-bleed (object-cover) + overlay gradasi tipis di tepi
//   kiri panel untuk blending ke form. Disembunyikan di <lg (halaman jadi 1 kolom).
// - prefers-reduced-motion ditangani FooterVideo (frame poster statis).
// Catatan: overlay gradasi ini untuk blending antar-panel, bukan pelanggaran aturan
// "no gradient" §5.4 PRD.md (aturan itu khusus pola diagonal Hero/Footer).
export default function AuthCard({ children }: { children: ReactNode }) {
  return (
    // min-h memperhitungkan AuthNavbar (h-16 = 4rem) agar pas viewport.
    <div className="min-h-[calc(100dvh-4rem)] lg:grid lg:grid-cols-2">
      {/* Panel form — m-auto (bukan items-center) agar konten tetap terpusat saat
          muat, dan TIDAK terpotong saat form lebih tinggi dari layar. */}
      <div className="relative flex bg-ink-950 px-8 py-12 lg:px-16 lg:py-16">
        {/* Garis aksen tipis di tepi kiri panel form */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1 bg-plum"
        />
        <div className="m-auto w-full max-w-md">{children}</div>
      </div>

      {/* Panel video — desktop only */}
      <div className="relative hidden overflow-hidden lg:block">
        <FooterVideo
          className="absolute inset-0 h-full w-full"
          mediaClassName=""
        />
        {/* Overlay gradasi tipis untuk blending ke panel form */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-ink-950/90 via-ink-950/40 to-transparent"
        />
      </div>
    </div>
  );
}